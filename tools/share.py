#!/usr/bin/env python3
"""The picture people see when they share a link: the front page's words beside its film's still, 1200 x 630.
   python3 tools/share.py     writes assets/_p/img/share-<lang>.jpg. Run it when the front page's heading or the film changes."""
import pathlib, subprocess, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
A = ROOT / 'assets/_p'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
WORDS = {'en': (78, ['One map for', 'everything', 'outdoors']), 'fi': (86, ['Yksi kartta', 'kaikkeen', 'ulkoiluun'])}  # the front page's h1

for lang, (size, lines) in WORDS.items():
    assert f'h1: "{" ".join(lines)}"' in (ROOT / f'content/{lang}/_index.md').read_text(), f"{lang}: not the front page's heading"
    with tempfile.TemporaryDirectory() as tmp:
        page, shot = pathlib.Path(tmp, 'share.html'), pathlib.Path(tmp, 'share.png')
        page.write_text(f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url({(A / 'fonts/bricolage-grotesque-700.woff2').as_uri()});font-weight:700}}*{{margin:0}}
body{{width:1200px;height:630px;overflow:hidden;background:#173f37;position:relative;font-family:B;font-weight:700;color:#fdf4e6}}
.map{{position:absolute;left:400px;top:0;width:800px;height:630px;clip-path:polygon(150px 0,100% 0,100% 100%,0 100%);background:#fff}}
.map i{{position:absolute;inset:0;clip-path:polygon(156px 0,100% 0,100% 100%,6px 100%);background:url({(A / 'film/alps.webp').as_uri()}) -205px -118px/1178px auto}}
.logo{{position:absolute;left:60px;top:54px;display:flex;align-items:center;gap:14px;font-size:46px;letter-spacing:-.05em}}.logo svg{{width:58px;height:58px;border-radius:15px;box-shadow:0 0 0 2px #ffffff30}}
h1{{position:absolute;left:58px;top:328px;transform:translateY(-50%);font-size:{size}px;line-height:.95;letter-spacing:-.045em}}h1 b{{color:#febf1f}}
p{{position:absolute;left:60px;bottom:22px;font:10.5px Arial;color:#8fa9a0}}
</style><div class="map"><i></i></div><div class="logo">{(A / 'img/icon.svg').read_text()}polku</div><h1>{'<br>'.join(lines)}<b>.</b></h1><p>© OpenStreetMap · Esri, Vantor, Earthstar Geographics · Mapterhorn</p>''')
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', f'--user-data-dir={tmp}/profile',
                        '--window-size=1200,630', f'--screenshot={shot}', page.as_uri()], check=True, capture_output=True, timeout=60)
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', shot, '--out', A / f'img/share-{lang}.jpg'], check=True, capture_output=True)
