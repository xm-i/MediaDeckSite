using MediaDeckSite.Data;
using MediaDeckSite.Models;
using MediaDeckSite.Options;
using MediaDeckSite.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Options;

namespace MediaDeckSite.Controllers;

/// <summary>
/// MediaDeck アプリおよび Web サイトからのフィードバックを受信して PostgreSQL へ保存する API コントローラ。
/// </summary>
[ApiController]
[Route("api/feedback")]
public class FeedbackController(
    AppDbContext dbContext,
    ISlackNotifier slackNotifier,
    IOptions<TurnstileOptions> turnstileOptions,
    ITurnstileVerifier turnstileVerifier,
    ILogger<FeedbackController> logger) : ControllerBase
{
    private const int MaxTitleLength = 500;
    private const int MaxDescriptionLength = 50_000;
    private const int MaxContactLength = 500;
    private const int MaxEnvironmentInfoLength = 10_000;
    private const int MaxStatisticsInfoLength = 20_000;
    private const int MaxLogContentLength = 500_000;
    private const long MinWebFormFillMilliseconds = 2_000;
    private const long MaxWebFormClockSkewMilliseconds = 60_000;
    private const int MaxScreenshotBytes = 10 * 1024 * 1024;
    private const int MaxScreenshotBase64Length = ((MaxScreenshotBytes + 2) / 3) * 4 + 4;

    private static readonly HashSet<string> AllowedCategories = new(StringComparer.Ordinal)
    {
        "BugReport",
        "FeatureRequest",
        "Other",
    };

    private static readonly HashSet<string> AllowedSources = new(StringComparer.Ordinal)
    {
        "app",
        "web",
    };

    /// <summary>
    /// Web フィードバックフォーム向けの公開設定（Turnstile の有効状態とサイトキー）を返す。
    /// </summary>
    [HttpGet("config")]
    public IActionResult GetConfig()
    {
        var turnstile = turnstileOptions.Value;
        return Ok(new
        {
            turnstileEnabled = turnstile.IsConfigured,
            turnstileSiteKey = turnstile.IsConfigured ? turnstile.SiteKey : null,
        });
    }

    /// <summary>
    /// フィードバックを受信・検証し、データベースへ保存する。
    /// </summary>
    [HttpPost]
    [EnableRateLimiting("feedback")]
    [RequestSizeLimit(15 * 1024 * 1024)]
    public async Task<IActionResult> PostAsync([FromBody] FeedbackRequest? request, CancellationToken cancellationToken)
    {
        if (request is null)
        {
            return BadRequest(new { error = "Request body is required." });
        }

        var source = string.IsNullOrWhiteSpace(request.Source)
            ? "app"
            : request.Source.Trim().ToLowerInvariant();
        if (!AllowedSources.Contains(source))
        {
            return BadRequest(new { error = "Invalid source. Allowed values are app, web." });
        }

        var clientIp = ClientIpResolver.GetClientIp(HttpContext);

        // Web フォーム送信時のスパム・Bot 対策（ハニーポットは入力検証より前に静かに破棄する）
        if (source == "web")
        {
            if (!string.IsNullOrWhiteSpace(request.Website))
            {
                logger.LogWarning("Honeypot triggered for web feedback from {ClientIp}.", clientIp);
                return Ok(new { ok = true });
            }

            var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            if (request.FormOpenedAt is null
                || nowMs - request.FormOpenedAt.Value < MinWebFormFillMilliseconds
                || request.FormOpenedAt.Value > nowMs + MaxWebFormClockSkewMilliseconds)
            {
                return BadRequest(new { error = "Please wait a moment before submitting your feedback." });
            }

            if (turnstileOptions.Value.IsConfigured)
            {
                var turnstileToken = request.TurnstileToken?.Trim();
                if (string.IsNullOrEmpty(turnstileToken)
                    || !await turnstileVerifier.VerifyAsync(turnstileToken, clientIp, cancellationToken))
                {
                    return BadRequest(new { error = "Human verification failed. Please try again." });
                }
            }
        }

        if (string.IsNullOrWhiteSpace(request.Category) || !AllowedCategories.Contains(request.Category))
        {
            return BadRequest(new { error = "Invalid category. Allowed values are BugReport, FeatureRequest, Other." });
        }

        var title = request.Title?.Trim();
        if (string.IsNullOrEmpty(title))
        {
            return BadRequest(new { error = "Title is required." });
        }

        if (title.Length > MaxTitleLength)
        {
            return BadRequest(new { error = $"Title must not exceed {MaxTitleLength} characters." });
        }

        var description = request.Description?.Trim();
        if (string.IsNullOrEmpty(description))
        {
            return BadRequest(new { error = "Description is required." });
        }

        if (description.Length > MaxDescriptionLength)
        {
            return BadRequest(new { error = $"Description must not exceed {MaxDescriptionLength} characters." });
        }

        DateTimeOffset submittedAt;
        if (source == "web")
        {
            submittedAt = (request.SubmittedAt ?? DateTimeOffset.UtcNow).ToUniversalTime();
        }
        else
        {
            if (request.SubmittedAt is null)
            {
                return BadRequest(new { error = "SubmittedAt is required." });
            }

            submittedAt = request.SubmittedAt.Value.ToUniversalTime();
        }

        var contact = string.IsNullOrWhiteSpace(request.Contact) ? null : request.Contact.Trim();
        if (contact is not null && contact.Length > MaxContactLength)
        {
            return BadRequest(new { error = $"Contact must not exceed {MaxContactLength} characters." });
        }

        var environmentInfo = NormalizeOptionalText(request.EnvironmentInfo);
        if (environmentInfo is not null && environmentInfo.Length > MaxEnvironmentInfoLength)
        {
            return BadRequest(new { error = $"EnvironmentInfo must not exceed {MaxEnvironmentInfoLength} characters." });
        }

        var statisticsInfo = NormalizeOptionalText(request.StatisticsInfo);
        if (statisticsInfo is not null && statisticsInfo.Length > MaxStatisticsInfoLength)
        {
            return BadRequest(new { error = $"StatisticsInfo must not exceed {MaxStatisticsInfoLength} characters." });
        }

        var logContent = NormalizeOptionalText(request.LogContent);
        if (logContent is not null && logContent.Length > MaxLogContentLength)
        {
            return BadRequest(new { error = $"LogContent must not exceed {MaxLogContentLength} characters." });
        }

        var screenshotResult = TryDecodeScreenshot(request.ScreenshotBase64);
        if (screenshotResult.ErrorResult is not null)
        {
            return screenshotResult.ErrorResult;
        }

        var entity = new FeedbackEntity
        {
            Source = source,
            Category = request.Category,
            Title = title,
            Description = description,
            Contact = contact,
            EnvironmentInfo = environmentInfo,
            StatisticsInfo = statisticsInfo,
            LogContent = logContent,
            ScreenshotData = screenshotResult.Data,
            ScreenshotMimeType = screenshotResult.MimeType,
            ScreenshotExtension = screenshotResult.Extension,
            SubmittedAt = submittedAt,
            ReceivedAt = DateTimeOffset.UtcNow,
            ClientIp = clientIp,
        };

        dbContext.Feedbacks.Add(entity);
        await dbContext.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Feedback {FeedbackId} saved (Source: {Source}, Category: {Category})", entity.Id, entity.Source, entity.Category);

        try
        {
            await slackNotifier.NotifyFeedbackAsync(entity, cancellationToken);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to send Slack notification for feedback {FeedbackId}.", entity.Id);
        }

        return Ok(new { ok = true });
    }

    private static string? NormalizeOptionalText(string? value) =>
        string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    private (byte[]? Data, string? MimeType, string? Extension, IActionResult? ErrorResult) TryDecodeScreenshot(string? base64)
    {
        if (string.IsNullOrWhiteSpace(base64))
        {
            return (null, null, null, null);
        }

        var trimmed = base64.Trim();
        if (trimmed.Length > MaxScreenshotBase64Length)
        {
            return (null, null, null, StatusCode(StatusCodes.Status413PayloadTooLarge, new { error = "Screenshot exceeds 10 MB limit." }));
        }

        byte[] bytes;
        try
        {
            bytes = Convert.FromBase64String(trimmed);
        }
        catch (FormatException)
        {
            return (null, null, null, BadRequest(new { error = "ScreenshotBase64 is not valid Base64." }));
        }

        if (bytes.Length == 0)
        {
            return (null, null, null, BadRequest(new { error = "Screenshot image data is empty." }));
        }

        if (bytes.Length > MaxScreenshotBytes)
        {
            return (null, null, null, StatusCode(StatusCodes.Status413PayloadTooLarge, new { error = "Screenshot exceeds 10 MB limit." }));
        }

        if (!ImageInspector.TryDetectFormat(bytes, out var mimeType, out var extension))
        {
            return (null, null, null, BadRequest(new { error = "Unsupported screenshot image format." }));
        }

        return (bytes, mimeType, extension, null);
    }
}
