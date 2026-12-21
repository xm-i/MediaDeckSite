# 共有用画像 public/og.png（1200x630）を作る。
# 使い方: python3 scripts/make-og-image.py <アプリ画面.png> src/images/Square150x150Logo.scale-200.png public/og.png
# 必要なもの: Pillow、Inter フォント（Linux）または Segoe UI フォント（Windows）
import os
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter


def load_font(candidates, size):
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    raise FileNotFoundError(f"フォントが見つかりません: {candidates}")


src, logo_p, out = sys.argv[1:4]
W,H=1200,630
bg=Image.new('RGB',(W,H),(32,32,32))
d=ImageDraw.Draw(bg)
shot=Image.open(src).convert('RGB')
sw=760; sh=int(shot.height*sw/shot.width)
shot=shot.resize((sw,sh),Image.LANCZOS)
x,y=W-sw+120, 90
# shadow
sh_img=Image.new('RGBA',(sw+80,sh+80),(0,0,0,0)); ImageDraw.Draw(sh_img).rounded_rectangle((40,48,sw+40,sh+48),12,fill=(0,0,0,150))
sh_img=sh_img.filter(ImageFilter.GaussianBlur(18)); bg.paste(sh_img,(x-40,y-40),sh_img)
mask=Image.new('L',(sw,sh),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,sw-1,sh-1),12,fill=255)
bg.paste(shot,(x,y),mask)
logo=Image.open(logo_p).convert('RGBA').resize((96,96),Image.LANCZOS)
bg.paste(logo,(72,150),logo)
f1=load_font(['/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf', r'C:\Windows\Fonts\seguisb.ttf'], 72)
f2=load_font(['/usr/share/fonts/opentype/inter/Inter-Regular.otf', r'C:\Windows\Fonts\segoeui.ttf'], 30)
d.text((72,276),'MediaDeck',font=f1,fill=(255,255,255))
d.text((74,372),'Media manager',font=f2,fill=(207,207,207))
d.text((74,412),'for Windows',font=f2,fill=(207,207,207))
d.rectangle((0,H-8,W,H),fill=(96,205,255))
bg.save(out,optimize=True)
