namespace MediaDeckSite.Services;

/// <summary>
/// Cloudflare Turnstile トークンを検証するサービスインターフェース。
/// </summary>
public interface ITurnstileVerifier
{
    /// <summary>
    /// Turnstile トークンを Cloudflare 検証 API へ問い合わせて確認する。
    /// </summary>
    /// <param name="token">クライアントから送信された Turnstile トークン。</param>
    /// <param name="remoteIp">クライアント IP アドレス（任意）。</param>
    /// <param name="cancellationToken">キャンセルトークン。</param>
    /// <returns>検証に成功した場合は <c>true</c>、それ以外は <c>false</c>。</returns>
    Task<bool> VerifyAsync(string token, string? remoteIp, CancellationToken cancellationToken = default);
}
