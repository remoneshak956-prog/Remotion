"""Builds every generated page from index.html + tools/content.py.
Client comments are live: assets/comments.js talks to the Apps Script in tools/comments-backend.gs.
Run from the repo root after any change to index.html:  python3 tools/build.py

tools/video-meta.json youtube id -> {"date":"YYYY-MM-DD...","seconds":N}   (enables VideoObject markup)
tools/site.json       {"theme":"dark|light" (first-visit default; the dashboard can change it live), "google_review_url":"https://g.page/r/.../review"}  (once the Google profile is verified)
"""
import os, re, sys, json, html, hashlib, subprocess, datetime
from urllib.parse import quote
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bs4 import BeautifulSoup
from content import *

SITE = 'https://myremotion.com'
TODAY = datetime.date.today().isoformat()
e = html.escape

def load(p, d):
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else d
META = load('tools/video-meta.json', {})
CFG = load('tools/site.json', {})

def ver(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]
def write(path, s):
    if path.endswith('.html'):   # versioned assets, so a deploy is never hidden by the CDN or browser cache
        s = re.sub(r'/assets/(pages\.css|light\.css|glass\.css|glass\.js|comments\.js)(\?v=\w+)?"', lambda m: f'/assets/{m.group(1)}?v={ver("assets/" + m.group(1))}"', s)
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(s)

THEME = '<!--theme--><script>' + open('tools/theme-head.js', encoding='utf-8').read().strip().replace('DEFAULT_THEME', CFG.get('theme', 'dark')) + '</script><link rel="stylesheet" href="/assets/light.css"><link rel="stylesheet" href="/assets/glass.css"><script src="/assets/glass.js" defer></script><!--/theme-->'
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap" rel="stylesheet">'
WA = 'https://wa.me/971502528669?text='
T = {
 'en': dict(home='Home', work='Work', quote='Get a quote', other='عربي', rev='Leave a review', how='How it works', faq='Questions',
            includes='What you can order', see='See the work', ctaH='Tell me what you need',
            ctaP='Send the idea, the length and the date. You get a quote directly on WhatsApp.', wa='Get a quote on WhatsApp',
            msg="Hi Remon, I'd like a quote for: "),
 'ar': dict(home='الرئيسية', work='الأعمال', quote='اطلب السعر', other='English', rev='اكتب رأيك', how='طريقة العمل', faq='أسئلة شائعة',
            includes='ما يمكنك طلبه', see='شاهد الأعمال', ctaH='أخبرني بما تحتاجه',
            ctaP='أرسل الفكرة والمدة والموعد، ويصلك السعر مباشرة على واتساب.', wa='اطلب السعر عبر واتساب',
            msg='مرحباً ريمون، أريد عرض سعر لـ: '),
}

def shell(lang, title, desc, path, body, alt=None, ld=None, img=None):
    t = T[lang]; ar = lang == 'ar'; base = '/ar/' if ar else '/'
    alts = ''.join(f'<link rel="alternate" hreflang="{k}" href="{SITE}{v}">' for k, v in (alt or {}).items())
    if alt: alts += f'<link rel="alternate" hreflang="x-default" href="{SITE}{alt["en"]}">'
    other = (alt or {}).get('en' if ar else 'ar', '/' if ar else '/ar/')
    def nav():
        out = ''
        for s in SERVICES:
            p = base + s['slug'] + '/'
            cur = ' aria-current="page"' if p == path else ''
            out += f'<a href="{p}"{cur}>{e(s[lang]["nav"])}</a>'
        return out
    lds = ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + '</script>' for x in (ld or []))
    img = img or SITE + '/og-remotion.png'
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{'rtl' if ar else 'ltr'}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE}{path}">{alts}<link rel="icon" href="/projects/app/favicon-48.png"><link rel="manifest" href="/manifest.json"><link rel="apple-touch-icon" href="/assets/app/site-apple-180.png"><meta name="theme-color" content="#000000"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Portfolio"><meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta property="og:type" content="website"><meta property="og:site_name" content="Remotion Creative"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{SITE}{path}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">
{FONTS}<link rel="stylesheet" href="/assets/pages.css">{THEME}{lds}</head>
<body>
<header class="top wrap"><a class="logo" href="{base}"><img src="/remotion-logo.png" alt="Remotion Creative"></a>
<div class="links">{nav()}</div>
<div class="end"><a class="lang" href="{other}" lang="{'en' if ar else 'ar'}">{t['other']}</a><a class="btn btn-sm" href="{WA}{quote(t['msg'])}" target="_blank" rel="noopener">{t['quote']}</a></div></header>
<main class="wrap">{body}</main>
<footer class="pf wrap"><nav aria-label="Footer"><a href="{base}">{t['home']}</a>{nav()}<a href="/reviews/">{t['rev']}</a></nav>
Remotion Creative For Parties &amp; Events Filming · Dubai, UAE · <a href="tel:+971502528669" dir="ltr">+971 50 252 8669</a></footer>
</body></html>
'''

def crumbs(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}

src = open('index.html', encoding='utf-8').read()
src = re.sub(r'<!--theme-->.*?<!--/theme-->', lambda m: THEME, src, flags=re.S)
write('index.html', src)
src = open('index.html', encoding='utf-8').read()

soup = BeautifulSoup(src, 'html.parser')
vids = []
for f in soup.select('.frame[data-yt]'):
    i = f['data-yt']; w = WORKS[i]
    vids.append(dict(id=i, cat=f['data-cat'], v='v' in f['class'], title=f.select_one('.cap h3').get_text(),
                     slug=w[0], ken=w[1], kar=w[2], tar=w[3], den=w[4], dar=w[5]))
urls = []

def card(v, lang):
    b = f'https://i.ytimg.com/vi/{v["id"]}/'
    thumb = b + ('oar2.jpg' if v['v'] else 'maxresdefault.jpg')
    n, k = (v['title'], v['ken']) if lang == 'en' else (v['tar'], v['kar'])
    return (f'<a class="card{" v" if v["v"] else ""}" href="/work/{v["slug"]}/"><div class="im"><img loading="lazy" src="{thumb}" '
            f'onload="if(this.naturalWidth<200){{this.onload=null;this.src=\'{b}hqdefault.jpg\'}}" onerror="this.onerror=null;this.src=\'{b}hqdefault.jpg\'" alt="{e(n)}"></div>'
            f'<div class="c"><h3>{e(n)}</h3><p>{e(k)}</p></div></a>')

def grid(vs, lang):
    h = [v for v in vs if not v['v']]; r = [v for v in vs if v['v']]
    return ((f'<div class="cards">{"".join(card(v, lang) for v in h)}</div>' if h else '')
            + (f'<div class="cards v">{"".join(card(v, lang) for v in r)}</div>' if r else ''))

def board_html(vid):
    if vid not in BOARDS: return ''
    from PIL import Image
    stem, bt, ben, bar, pages = BOARDS[vid]; ims = ''
    for p in pages:
        out = f'assets/boards/{stem}-{p:02d}.webp'
        if not os.path.exists(out):
            os.makedirs('assets/boards', exist_ok=True)
            subprocess.run(['pdftoppm', '-r', '80', '-f', str(p), '-l', str(p), '-png', '-singlefile', stem + '.pdf', '/tmp/pg'], check=True)
            im = Image.open('/tmp/pg.png').convert('RGB'); im.thumbnail((900, 900)); im.save(out, quality=80)
        W, H = Image.open(out).size
        ims += f'<img loading="lazy" width="{W}" height="{H}" src="/{out}" alt="{e(bt)} storyboard, page {p}">'
    return (f'<section><h2>Storyboard: {e(bt)}</h2><p class="lead" style="margin:0 0 26px">{e(ben)}</p><div class="board">{ims}</div>'
            f'<a class="btn btn-ghost" href="/{stem}.pdf" target="_blank" rel="noopener">Open the full storyboard (PDF)</a></section>')

# ---- one watch page per video
for v in vids:
    path = f'/work/{v["slug"]}/'; cen, car, csl = CH[v['cat']]
    title = f'{v["title"]} | {v["ken"].split(" · ")[0]} by Remotion Creative, Dubai'
    embed = f'https://www.youtube.com/embed/{v["id"]}'
    ld = [crumbs([('Home', '/'), (cen, f'/{csl}/'), (v['title'], path)])]
    m = META.get(v['id'])
    if m:
        s = m['seconds']
        ld.append({"@context": "https://schema.org", "@type": "VideoObject", "name": v['title'], "description": v['den'],
                   "thumbnailUrl": [f'https://i.ytimg.com/vi/{v["id"]}/hqdefault.jpg'], "uploadDate": m['date'],
                   "duration": f'PT{s//60}M{s%60}S', "embedUrl": embed,
                   "creator": {"@type": "Organization", "@id": SITE + "/#business", "name": "Remotion Creative"}})
    others = [x for x in vids if x['cat'] == v['cat'] and x is not v]
    others = sorted(others, key=lambda x: x['v'] != v['v'])
    same = [x for x in others if x['v'] == v['v']][:5 if v['v'] else 3]
    if len(same) < 2: same += [x for x in others if x['v'] != v['v']][:5]
    ask = quote("Hi Remon, I'd like something like: " + v['title'])
    body = f'''<p class="crumb"><a href="/">Home</a> / <a href="/{csl}/">{e(cen)}</a> / {e(v["title"])}</p>
<section class="hero-s"><div class="watch{' v' if v['v'] else ''}"><div class="player"><iframe src="https://www.youtube-nocookie.com/embed/{v["id"]}?rel=0&amp;playsinline=1" title="{e(v['title'])}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
<div class="info"><p class="kind">{e(v["ken"])}</p><h1>{e(v["title"])}</h1><p class="lead">{e(v["den"])}</p>
<div class="ar-t" lang="ar" dir="rtl"><b>{e(v["tar"])}</b>{e(v["dar"])}</div>
<div class="row"><a class="btn" href="{WA}{ask}" target="_blank" rel="noopener">Ask for one like this</a><a class="btn btn-ghost" href="/{csl}/">{e(cen)}</a></div></div></div></section>
{board_html(v['id'])}<section><h2>More {e(cen)}</h2>{grid(same, 'en')}</section>'''
    write(path[1:] + 'index.html', shell('en', title, v['den'], path, body, ld=ld, img=f'https://i.ytimg.com/vi/{v["id"]}/hqdefault.jpg'))
    urls.append((path, None))

# ---- service pages, English + Arabic
for s in SERVICES:
    alt = {'en': f'/{s["slug"]}/', 'ar': f'/ar/{s["slug"]}/'}
    for lang in ('en', 'ar'):
        d = s[lang]; t = T[lang]; path = alt[lang]; o = 0 if lang == 'en' else 2
        hm = '/' if lang == 'en' else '/ar/'
        vs = [v for v in vids if v['cat'] == s['cat']]
        if s['slug'] == 'event-filming-dubai': vs = [v for v in vs if not v['v']]
        faq = ''.join(f'<details><summary>{e(q[o])}</summary><p>{e(q[o+1])}</p></details>' for q in s['en']['faq'])
        items = ''.join(f'<div><h3>{e(a)}</h3><p>{e(b)}</p></div>' for a, b in d['list'])
        steps = ''.join(f'<li><h3>{e(a)}</h3><p>{e(b)}</p></li>' for a, b in STEPS[lang])
        wa = WA + quote(t['msg'] + d['nav'])
        start = f'<p class="from">{s["start"][lang]}</p>' if 'start' in s else ''
        body = f'''<p class="crumb"><a href="{hm}">{t["home"]}</a> / {e(d["nav"])}</p>
<section class="hero-s"><h1>{d["h"]}</h1><p class="lead">{e(d["lead"])}</p>{start}<div class="row"><a class="btn" href="{wa}" target="_blank" rel="noopener">{t["wa"]}</a><a class="btn btn-ghost" href="#work">{t["see"]}</a></div></section>
<section id="work"><h2>{t["work"]}</h2>{grid(vs, lang)}</section>
<section><h2>{t["includes"]}</h2><div class="list">{items}</div></section>
<section><h2>{t["how"]}</h2><ol class="steps">{steps}</ol></section>
<section><h2>{t["faq"]}</h2>{faq}</section>
<section><div class="end-cta"><h2>{t["ctaH"]}</h2><p>{t["ctaP"]}</p><div class="row"><a class="btn" href="{wa}" target="_blank" rel="noopener">{t["wa"]}</a></div></div></section>'''
        ld = [crumbs([(t['home'], hm), (d['nav'], path)]),
              {"@context": "https://schema.org", "@type": "Service", "name": d['nav'], "description": d['desc'], "url": SITE + path,
               "areaServed": {"@type": "Country", "name": "United Arab Emirates"},
               "provider": {"@type": "ProfessionalService", "@id": SITE + "/#business", "name": "Remotion Creative"}}]
        write(path[1:] + 'index.html', shell(lang, d['title'], d['desc'], path, body, alt=alt, ld=ld)); urls.append((path, alt))

# ---- review page
g = CFG.get('google_review_url')
gbtn = f'<section style="padding:0 0 34px"><a class="btn" href="{e(g)}" target="_blank" rel="noopener">Review on Google · قيّم على جوجل</a></section>' if g else ''
body = f'''<p class="crumb"><a href="/">Home</a> / Reviews</p>
<section class="hero-s"><div class="cm"><div><h1>Worked with me? <span class="grad">Say how it went</span></h1>
<p class="lead">Write it in your own words. It takes less than a minute and appears here and on the home page.</p>
<p class="lead" lang="ar" dir="rtl">اكتب رأيك بكلماتك. يستغرق أقل من دقيقة، ويظهر هنا وعلى الصفحة الرئيسية.</p></div>
<div><form id="cmForm">
<fieldset><legend>Rating (optional) · التقييم (اختياري)</legend><div class="rate" dir="ltr">{''.join(f'<input type="radio" name="stars" id="s{n}" value="{n}"><label for="s{n}" aria-label="{n} / 5">★</label>' for n in (5,4,3,2,1))}</div></fieldset>
<label>Your comment · تعليقك<textarea name="text" required minlength="4" maxlength="900" dir="auto"></textarea></label>
<label>Your name (optional) · الاسم (اختياري)<input name="name" maxlength="60" autocomplete="name" dir="auto"></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="note">Your comment will be public. Without a name it shows as Unknown. · سيظهر تعليقك للجميع، وبدون اسم يظهر Unknown.</p>
<div class="row" style="margin-top:0"><button class="btn" type="submit">Publish · نشر</button></div></form>
<p class="msg" id="cmMsg" role="status"></p></div></div></section>
{gbtn}<section id="cmAll" hidden><h2>What clients say <span class="grad" lang="ar">آراء العملاء</span></h2><div class="tm-grid" id="cmList"></div></section>
<script src="/assets/comments.js" defer></script>'''
write('reviews/index.html', shell('en', 'Client Reviews | Remotion Creative Dubai', 'Read what clients say about working with Remotion Creative in Dubai, and add your own comment.', '/reviews/', body))
mbody = '''<section class="hero-s mgp"><h1 data-en="Website">الموقع</h1><p class="msg" id="mgMsg">…</p>
<form class="box" id="mgKey" hidden><label><span data-en="Paste your manage link here once. This device will remember it.">الصق رابط الإدارة هنا مرة واحدة، وسيتذكره هذا الجهاز.</span><input name="k" dir="ltr" autocomplete="off" autocapitalize="none" spellcheck="false" required></label><div class="row" style="margin-top:0"><button class="btn btn-sm" data-en="Open">فتح</button></div></form>
<div id="mgLook" hidden><h2 data-en="Brightness">الإضاءة</h2><p class="note" data-en="Your choice is what every visitor sees. Visitors have no switch.">اختيارك هو ما يراه كل الزوار، ولا يوجد زر تبديل عندهم.</p>
<div class="looks" role="group"><button type="button" class="look" data-look="dark"><span class="sw sw-d"><i></i><i></i><i></i></span><b data-en="Dark">داكن</b></button><button type="button" class="look" data-look="light"><span class="sw sw-l"><i></i><i></i><i></i></span><b data-en="Light">فاتح</b></button></div>
<p class="msg" id="lkMsg" role="status"></p><p class="note"><span data-en="See it first without changing the site:">شاهده أولاً بدون تغيير الموقع:</span> <a href="/?theme=light" target="_blank" data-en="light">الفاتح</a> · <a href="/?theme=dark" target="_blank" data-en="dark">الداكن</a></p>
<h2 style="margin-top:44px" data-en="Comments">التعليقات</h2></div>
<p class="note" id="mgCount"></p>
<div class="box" id="mgBox" hidden><h3 data-en="Client link">رابط العملاء</h3><p class="note" style="margin:6px 0 14px" data-en="Comments written from this link appear on the site right away.">التعليق المكتوب من هذا الرابط يظهر على الموقع فوراً.</p><input id="mgLink" readonly dir="ltr" aria-label="Client link"><div class="row" style="margin-top:14px"><button class="btn btn-sm" id="mgCopy" data-en="Copy link">نسخ الرابط</button><a class="btn btn-sm btn-ghost" id="mgWa" target="_blank" rel="noopener" data-en="Send on WhatsApp">إرسال على واتساب</a></div></div>
<div id="mgList" style="max-width:720px"></div></section><script src="/assets/comments.js" defer></script>'''
write('reviews/manage/index.html', shell('ar', 'إدارة الموقع', 'صفحة خاصة', '/reviews/manage/', mbody).replace(THEME, '').replace('<link rel="canonical"', '<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><link rel="canonical"', 1))
urls.append(('/reviews/', None))

# ---- Arabic home page
a = BeautifulSoup(src, 'html.parser')
for el in a.select('[data-ar]'):
    ar = el['data-ar']; el['data-ar'] = ''; el.clear(); el.append(BeautifulSoup(ar, 'html.parser'))
a.html['lang'] = 'ar'; a.html['dir'] = 'rtl'
AT = 'Remotion Creative | إعلانات وأفلام AI وتصوير فعاليات في دبي'
AD = 'ريمون إسحق فايز: إعلانات وأفلام قصيرة بالذكاء الاصطناعي وتصوير ومونتاج الفعاليات و3D وموشن جرافيك في دبي والإمارات. اطلب السعر على واتساب.'
a.title.string = AT; a.select_one('meta[name=description]')['content'] = AD
a.select_one('link[rel=canonical]')['href'] = SITE + '/ar/'
for p, val in (('og:title', AT), ('og:description', AD), ('og:url', SITE + '/ar/')):
    a.select_one(f'meta[property="{p}"]')['content'] = val
lb = a.select_one('#langBtn'); lb.string = 'English'; lb['href'] = '/'; lb['lang'] = 'en'
slugs = {s['slug'] for s in SERVICES}
for l in a.select('a[href]'):
    if l['href'].strip('/') in slugs: l['href'] = '/ar' + l['href']
write('ar/index.html', str(a))

# ---- sitemap + robots
def u(path, alt):
    x = ''.join(f'<xhtml:link rel="alternate" hreflang="{k}" href="{SITE}{p}"/>' for k, p in (alt or {}).items())
    return f'<url><loc>{SITE}{path}</loc><lastmod>{TODAY}</lastmod>{x}</url>'
home = {'en': '/', 'ar': '/ar/'}
rows = [u('/', home), u('/ar/', home)] + [u(p, x) for p, x in urls]
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(rows) + '\n</urlset>\n')
write('robots.txt', f'User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: {SITE}/sitemap.xml\n')
print(len(rows), 'urls')
