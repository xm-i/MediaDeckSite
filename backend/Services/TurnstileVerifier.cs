using System.Text.Json;
using MediaDeckSite.Options;
using Microsoft.Extensions.Options;

namespace MediaDeckSite.Services;

/// <summary>
/// Cloudflare Turnstile の siteverify API を用いてトークンを検証するサービス。
/// </summary>
public class TurnstileVerifier(
    HttpClient httpClient,
    IOptions<TurnstileOptions> options,
    ILogger<TurnstileVerifier> logger) : ITurnstileVerifier
{
    private const string SiteVerifyEndpoint = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    /// <inheritdoc />
    public async Task<bool> VerifyAsync(string token, string? remoteIp, CancellationToken cancellationToken = default)
    {
        var turnstile = options.Value;
        if (!turnstile.IsConfigured || string.IsNullOrWhiteSpace(token))
        {
            return false;
        }

        var fields = new List<KeyValuePair<string, string>>
        {
            new("secret", turnstile.SecretKey),
            new("response", token),
        };
        if (!string.IsNullOrWhiteSpace(remoteIp) && !string.Equals(remoteIp, "unknown", StringComparison.Ordinal))
        {
            fields.Add(new("remoteip", remoteIp));
        }

        try
        {
            using var content = new FormUrlEncodedContent(fields);
            using var response = await httpClient.PostAsync(SiteVerifyEndpoint, content, cancellationToken);
            if (!response.IsSuccessStatusCode)
            {
                logger.LogWarning("Turnstile verification endpoint returned HTTP {StatusCode}.", (int)response.StatusCode);
                return false;
            }

            var body = await response.Content.ReadAsStringAsync(cancellationToken);
            using var doc = JsonDocument.Parse(body);
            if (doc.RootElement.TryGetProperty("success", out var successProp) && successProp.ValueKind == JsonValueKind.True)
            {
                return true;
            }

            var errorCodes = ExtractErrorCodes(doc.RootElement);
            logger.LogWarning("Turnstile verification failed. ErrorCodes: {ErrorCodes}", errorCodes);
            return false;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (JsonException ex)
        {
            logger.LogWarning(ex, "Failed to parse Turnstile verification response.");
            return false;
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Turnstile verification request failed.");
            return false;
        }
    }

    private static string ExtractErrorCodes(JsonElement root)
    {
        if (!root.TryGetProperty("error-codes", out var codesProp) || codesProp.ValueKind != JsonValueKind.Array)
        {
            return "none";
        }

        var codes = new List<string>();
        foreach (var item in codesProp.EnumerateArray())
        {
            if (item.ValueKind == JsonValueKind.String && item.GetString() is { Length: > 0 } code)
            {
                codes.Add(code);
            }
        }

        return codes.Count > 0 ? string.Join(", ", codes) : "none";
    }
}
