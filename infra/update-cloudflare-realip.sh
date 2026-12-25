#!/bin/sh
# Cloudflare が公開している IP 範囲から、nginx の realip 設定（/etc/nginx/snippets/cloudflare-realip.conf）を作り直す。
# mediadeck.xm-i.net.conf がこの snippet を include し、Cloudflare から来た接続だけ CF-Connecting-IP を接続元として使う。
# Cloudflare の IP 範囲はまれに増えるため、月に 1 回程度 root で実行する（cron 例は infra/README.md）。
set -eu

OUTPUT=/etc/nginx/snippets/cloudflare-realip.conf
WORK_DIR=$(mktemp -d)
trap 'rm -rf "$WORK_DIR"' EXIT

# 取得に失敗したら既存の設定を残して終了する
curl -fsS --max-time 30 https://www.cloudflare.com/ips-v4 -o "$WORK_DIR/ips-v4"
curl -fsS --max-time 30 https://www.cloudflare.com/ips-v6 -o "$WORK_DIR/ips-v6"

{
    echo "# このファイルは infra/update-cloudflare-realip.sh が生成する。手で編集しない"
    # 取得した一覧の末尾には改行がないため、間に改行を入れてつなぐ（入れないと IPv4 の最後と IPv6 の最初がくっつく）
    for cidr in $(cat "$WORK_DIR/ips-v4"; echo; cat "$WORK_DIR/ips-v6"); do
        # IP 範囲の形（数字・16 進数・. ・: と /長さ）以外の行は使わない
        if ! printf '%s\n' "$cidr" | grep -Eq '^[0-9A-Fa-f.:]+/[0-9]{1,3}$'; then
            echo "Unexpected line in Cloudflare IP list: $cidr" >&2
            exit 1
        fi
        echo "set_real_ip_from $cidr;"
    done
    echo "real_ip_header CF-Connecting-IP;"
} > "$WORK_DIR/cloudflare-realip.conf"

if ! grep -q '^set_real_ip_from ' "$WORK_DIR/cloudflare-realip.conf"; then
    echo "Cloudflare IP list is empty." >&2
    exit 1
fi

# 設定が壊れていたら元に戻して終了する
if [ -f "$OUTPUT" ]; then
    cp "$OUTPUT" "$WORK_DIR/previous.conf"
fi
install -m 644 "$WORK_DIR/cloudflare-realip.conf" "$OUTPUT"
if ! nginx -t; then
    if [ -f "$WORK_DIR/previous.conf" ]; then
        install -m 644 "$WORK_DIR/previous.conf" "$OUTPUT"
    else
        rm -f "$OUTPUT"
    fi
    echo "nginx -t failed. The previous realip settings were restored." >&2
    exit 1
fi
systemctl reload nginx
