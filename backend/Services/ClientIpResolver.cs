namespace MediaDeckSite.Services;

/// <summary>
/// リバースプロキシ配下のリクエストからクライアント IP アドレスを抽出するヘルパー。
/// </summary>
public static class ClientIpResolver
{
    private const int MaxIpLength = 64;

    /// <summary>
    /// クライアント IP を取得する。
    /// </summary>
    /// <remarks>
    /// <para>nginx は realip モジュールで Cloudflare の IP 範囲から来た接続にだけ <c>CF-Connecting-IP</c> を採用し、
    /// その結果（<c>$remote_addr</c>）を <c>X-Forwarded-For</c> で渡す。<c>UseForwardedHeaders</c> はループバック（nginx）
    /// から来た <c>X-Forwarded-For</c> だけを <see cref="ConnectionInfo.RemoteIpAddress"/> に反映するため、ここではその値だけを使う。</para>
    /// <para><c>CF-Connecting-IP</c> や <c>X-Real-IP</c> を直接読むと、Cloudflare を通らない接続から自由に書き換えられ、
    /// レート制限や記録する IP を偽られるため読まない。</para>
    /// </remarks>
    public static string GetClientIp(HttpContext context)
    {
        var address = context.Connection.RemoteIpAddress;
        if (address is null)
        {
            return "unknown";
        }

        if (address.IsIPv4MappedToIPv6)
        {
            address = address.MapToIPv4();
        }

        var candidate = address.ToString();
        return candidate.Length <= MaxIpLength ? candidate : candidate[..MaxIpLength];
    }
}
