namespace MediaDeckSite.Models;

/// <summary>
/// クライアント（アプリおよび Web サイト）からのフィードバック送信リクエスト DTO。
/// </summary>
public class FeedbackRequest
{
    /// <summary>
    /// 送信元区分（<c>app</c> または <c>web</c>）。省略時は <c>app</c> として扱う。
    /// </summary>
    public string? Source { get; set; }

    /// <summary>
    /// フィードバック種別（<c>BugReport</c> / <c>FeatureRequest</c> / <c>Other</c>）。
    /// </summary>
    public string? Category { get; set; }

    /// <summary>
    /// 件名。
    /// </summary>
    public string? Title { get; set; }

    /// <summary>
    /// 詳細内容。
    /// </summary>
    public string? Description { get; set; }

    /// <summary>
    /// 送信日時（アプリ送信時は必須、Web 送信時は省略可）。
    /// </summary>
    public DateTimeOffset? SubmittedAt { get; set; }

    /// <summary>
    /// 返信先・連絡先（任意）。
    /// </summary>
    public string? Contact { get; set; }

    /// <summary>
    /// 環境情報（任意）。
    /// </summary>
    public string? EnvironmentInfo { get; set; }

    /// <summary>
    /// ライブラリ統計情報（任意）。
    /// </summary>
    public string? StatisticsInfo { get; set; }

    /// <summary>
    /// 直近のログ内容（任意）。
    /// </summary>
    public string? LogContent { get; set; }

    /// <summary>
    /// 添付スクリーンショットの Base64 文字列（任意）。
    /// </summary>
    public string? ScreenshotBase64 { get; set; }

    /// <summary>
    /// Web フォーム向けのハニーポット項目（人間は入力しない）。
    /// </summary>
    public string? Website { get; set; }

    /// <summary>
    /// Web フォームを開いた時刻（Unix ミリ秒）。
    /// </summary>
    public long? FormOpenedAt { get; set; }

    /// <summary>
    /// Cloudflare Turnstile の検証トークン（Turnstile 有効時の Web 送信で使用）。
    /// </summary>
    public string? TurnstileToken { get; set; }
}
