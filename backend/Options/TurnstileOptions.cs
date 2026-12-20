namespace MediaDeckSite.Options;

/// <summary>
/// Cloudflare Turnstile 検証用の設定オプション。
/// </summary>
public class TurnstileOptions
{
    public const string SectionName = "Turnstile";

    /// <summary>
    /// フロントエンドへ配布する公開サイトキー。
    /// </summary>
    public string SiteKey { get; set; } = string.Empty;

    /// <summary>
    /// サーバーサイド検証に使用するシークレットキー。
    /// </summary>
    public string SecretKey { get; set; } = string.Empty;

    /// <summary>
    /// サイトキーおよびシークレットキーが有効に設定されているかどうか。
    /// </summary>
    public bool IsConfigured =>
        !string.IsNullOrWhiteSpace(SiteKey)
        && !string.IsNullOrWhiteSpace(SecretKey)
        && !SiteKey.Contains("CHANGE_ME", StringComparison.Ordinal)
        && !SecretKey.Contains("CHANGE_ME", StringComparison.Ordinal);
}
