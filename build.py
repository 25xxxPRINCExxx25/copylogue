import re,sys
src=open('index.html',encoding='utf-8').read()

hstart=src.find('<header id="site-header"')
hend=src.find('<main>')
header=src[hstart:hend]

fstart=src.find('<footer')
fend=src.find('</footer>')+len('</footer>')
footer=src[fstart:fend]

# --- header link rewrite ---
hdr=header.replace('<a class="brand" href="#" aria-label="Copylogue home">','<a class="brand" href="index.html" aria-label="Copylogue home">')
hdr=hdr.replace('<a class="brand" href="#"><img class="brand-logo" src=','<a class="brand" href="index.html"><img class="brand-logo" src=')
hdr=hdr.replace('<div class="item"><a href="#">About us</a></div>','<div class="item"><a href="index.html">About us</a></div>')
hdr=hdr.replace('<div class="item"><a href="#">Blog</a></div>','<div class="item"><a href="index.html">Blog</a></div>')
hdr=hdr.replace('<div class="item"><a href="#">Contact us</a></div>','<div class="item"><a href="#contact">Contact us</a></div>')
# services dropdown -> the two real services
old_panel='''<div class="panel"><div class="card"><h4>Services</h4>
          <a href="#">Positioning</a>
          <a href="#">Messaging</a>
          <a href="#">Copy</a>
          <a href="#">Design</a>
          <a href="#">Development</a>
          <a href="#">Measurement</a>
        </div></div>'''
new_panel='''<div class="panel"><div class="card"><h4>Services</h4>
          <a href="sales-page-audit.html">Sales page audit &mdash; &#8377;999</a>
          <a href="sales-page-rebuild.html">Sales page rebuild</a>
          <a href="index.html#services">All services</a>
        </div></div>'''
assert old_panel in hdr, "panel not found"
hdr=hdr.replace(old_panel,new_panel)
old_sub='<div class="sub"><a href="#">Positioning</a><a href="#">Messaging</a><a href="#">Copy</a><a href="#">Design</a><a href="#">Development</a><a href="#">Measurement</a></div>'
new_sub='<div class="sub"><a href="sales-page-audit.html">Sales page audit &mdash; &#8377;999</a><a href="sales-page-rebuild.html">Sales page rebuild</a><a href="index.html#services">All services</a></div>'
assert old_sub in hdr, "sub not found"
hdr=hdr.replace(old_sub,new_sub)
hdr=hdr.replace('<a class="dlink" href="#">About us</a>','<a class="dlink" href="index.html">About us</a>')
hdr=hdr.replace('<a class="dlink" href="#">Blog</a>','<a class="dlink" href="index.html">Blog</a>')
hdr=hdr.replace('<a class="dlink" href="#">Contact us</a>','<a class="dlink" href="#contact">Contact us</a>')

# --- footer link rewrite ---
ftr=footer.replace('<a class="ft-mail" href="#">','<a class="ft-mail" href="#contact">')
ftr=ftr.replace('<div class="ft-col"><h4>Services</h4><a href="#">Page audit</a><a href="#">Copywriting</a><a href="#">Page design</a><a href="#">Tech &amp; speed</a><a href="#">Ad-to-page match</a><a href="#">Landing page build</a></div>',
 '<div class="ft-col"><h4>Services</h4><a href="sales-page-audit.html">Page audit</a><a href="index.html">Copywriting</a><a href="index.html">Page design</a><a href="index.html">Tech &amp; speed</a><a href="index.html">Ad-to-page match</a><a href="sales-page-rebuild.html">Landing page build</a></div>')
ftr=ftr.replace('<div class="ft-col"><h4>Company</h4><a href="#">About us</a><a href="#">Services</a><a href="#">Blog</a><a href="#">Contact us</a></div>',
 '<div class="ft-col"><h4>Company</h4><a href="index.html">About us</a><a href="index.html#services">Services</a><a href="index.html">Blog</a><a href="#contact">Contact us</a></div>')
ftr=ftr.replace('<div class="ft-legal"><a href="#">Privacy Policy</a><a href="#">Terms</a></div>',
 '<div class="ft-legal"><a href="index.html">Privacy Policy</a><a href="index.html">Terms</a></div>')

PAGES=[
 ('sales-page-audit.html','content-audit.html','Sales Page Conversion Audit — Copylogue',
  'A 30-minute live call and a written report that show exactly where your page loses buyers, why they leave, and what to fix first. ₹999.'),
 ('sales-page-rebuild.html','content-rebuild.html','Sales Page Rebuild — Copylogue',
  'ARROW™ rebuilds your sales page around why your buyers say yes: 50-check audit, buyer research, new copy, design and a live page in 7–15 days.'),
]
tpl='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<link rel="stylesheet" href="site.css">
<link rel="stylesheet" href="service.css">
</head>
<body class="sp-page">
{header}
<main class="sp">
{content}
</main>
{footer}
<script src="service.js" defer></script>
</body>
</html>
'''
for out,contentf,title,desc in PAGES:
    content=open(contentf,encoding='utf-8').read()
    open(out,'w',encoding='utf-8').write(tpl.format(title=title,desc=desc,header=hdr,content=content,footer=ftr))
    print(out,'written',len(content))
