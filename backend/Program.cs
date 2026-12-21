using System.Threading.RateLimiting;
using MediaDeckSite.Data;
using MediaDeckSite.Options;
using MediaDeckSite.Services;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

var wwwrootPath = Path.Combine(builder.Environment.ContentRootPath, "wwwroot");
var frontendDistPath = Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, "..", "frontend", "dist"));
if (!Directory.Exists(wwwrootPath) && Directory.Exists(frontendDistPath))
{
    builder.Environment.WebRootPath = frontendDistPath;
    builder.Environment.WebRootFileProvider = new PhysicalFileProvider(frontendDistPath);
}

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.Configure<SlackOptions>(builder.Configuration.GetSection(SlackOptions.SectionName));
builder.Services.AddHttpClient<ISlackNotifier, SlackNotifier>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(15);
});

builder.Services.Configure<TurnstileOptions>(builder.Configuration.GetSection(TurnstileOptions.SectionName));
builder.Services.AddHttpClient<ITurnstileVerifier, TurnstileVerifier>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(10);
});

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.OnRejected = async (context, cancellationToken) =>
    {
        context.HttpContext.Response.StatusCode = StatusCodes.Status429TooManyRequests;
        await context.HttpContext.Response.WriteAsJsonAsync(new { error = "Too Many Requests" }, cancellationToken);
    };

    options.AddPolicy("feedback", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            partitionKey: ClientIpResolver.GetClientIp(httpContext),
            factory: _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromMinutes(1),
                QueueLimit = 0,
                AutoReplenishment = true,
            }));
});

builder.Services.AddControllers();
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
});

var app = builder.Build();

app.UseForwardedHeaders();

// プリレンダリング済みのページ（/docs/tools → wwwroot/docs/tools/index.html）を末尾スラッシュなしで返す
app.Use(async (context, next) =>
{
    var path = context.Request.Path.Value;
    if ((HttpMethods.IsGet(context.Request.Method) || HttpMethods.IsHead(context.Request.Method))
        && path is { Length: > 1 }
        && !path.EndsWith('/')
        && !Path.HasExtension(path)
        && !path.StartsWith("/api/", StringComparison.OrdinalIgnoreCase))
    {
        var candidate = app.Environment.WebRootFileProvider.GetFileInfo($"{path}/index.html");
        if (candidate.Exists)
        {
            context.Request.Path = $"{path}/index.html";
        }
    }

    await next();
});

app.UseDefaultFiles();
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = context =>
    {
        var headers = context.Context.Response.Headers;
        // /assets/ はファイル名にハッシュが入っているので長期キャッシュ、HTML は毎回確認させる
        if (context.Context.Request.Path.StartsWithSegments("/assets"))
        {
            headers.CacheControl = "public, max-age=31536000, immutable";
        }
        else if (context.File.Name.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
        {
            headers.CacheControl = "no-cache";
        }
    },
});

// 静的ファイルの書き換えより後でルーティングする（先にフォールバックのエンドポイントが選ばれると静的ファイルが返らない）
app.UseRouting();
app.UseRateLimiter();

app.MapControllers();

app.MapGet("/api/health", () => Results.Ok(new
{
    status = "ok",
    timestamp = DateTimeOffset.UtcNow,
}));

app.Map("/api/{**slug}", () => Results.NotFound(new { error = "Not Found" }));

// URL 先頭の言語スラッグ（en, ja, zh-hans, pt-br など）らしいか。英字とハイフンだけなので、そのままファイルパスに使える
static bool IsLocaleSlug(string segment) =>
    segment.Length is >= 2 and <= 7 && segment.All(c => char.IsAsciiLetter(c) || c == '-');

// ページはすべてビルド時に書き出しているので、どれにも当たらないパスは 404 ページを 404 で返す
// （/ja/... のように言語プレフィックスがあれば、その言語の /<lang>/404.html を返す）
app.MapFallback(async context =>
{
    var firstSegment = context.Request.Path.Value?.Split('/', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault();
    var localizedPage = firstSegment is not null && IsLocaleSlug(firstSegment)
        ? app.Environment.WebRootFileProvider.GetFileInfo($"{firstSegment.ToLowerInvariant()}/404.html")
        : null;
    var notFoundPage = localizedPage is { Exists: true }
        ? localizedPage
        : app.Environment.WebRootFileProvider.GetFileInfo("404.html");
    context.Response.StatusCode = StatusCodes.Status404NotFound;
    if (notFoundPage.Exists)
    {
        context.Response.ContentType = "text/html; charset=utf-8";
        await context.Response.SendFileAsync(notFoundPage);
    }
});

app.Run();
