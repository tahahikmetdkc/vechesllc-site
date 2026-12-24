#!/usr/bin/env python3
"""Writes every page of vechesllc.com. Edit the words here, then run: python3 src/build.py"""
import html, math, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
e = html.escape
CALL = 'Quoted after a 20-minute call'
TABS = [('regulatory', 'Regulatory'), ('decisions', 'Decisions'), ('security', 'Security'), ('automation', 'Automation')]

# id, tab, title, one line, what you get, price, price note, contact choice, extra link
JOBS = {
'regulatory': [
 ('gap-review', 'Gap review', 'Know where you stand.', 'We compare your systems and records with the rules that apply to you.', ['Gaps ranked by risk', 'A fix and an owner for each', 'An evidence list for your files'], CALL, '', 'Regulatory gap review'),
 ('software', 'Software', 'Software you can prove.', 'Computer system validation for the software and controls that run your line.', ['Requirements and risk assessment', 'Test scripts and results', 'Full traceability'], CALL, '', 'Validation and qualification'),
 ('packaging', 'Packaging', 'Packs that hold up.', 'Filling, sealing and labeling, tested across their operating range.', ['Validation protocol', 'Recorded test runs', 'Final report'], CALL, '', 'Validation and qualification'),
 ('inspection', 'Inspection', 'See every defect.', 'Setup and qualification support for semi-automated visual inspection (SAVI).', ['Defect sets', 'Operator comparison', 'Qualification support'], CALL, '', 'Validation and qualification'),
 ('equipment', 'Equipment', 'Ready to run. On record.', 'Installation, operational and performance qualification, robotic cells included.', ['IQ, OQ and PQ protocols', 'Execution on your floor', 'Signed-off reports'], CALL, '', 'Validation and qualification'),
 ('smoke', 'Smoke studies', 'See how air really moves.', 'Planned and filmed airflow studies for filling lines, turbines and buildings.', ['Study plan', 'Filmed airflow', 'Written findings'], CALL, '', 'Smoke study')],
'decisions': [
 ('site-report', 'Site report', 'One parcel. One verdict.', 'Everything that matters about a site, before you spend on it.', ['Scores and constraints', 'Land and rent comparisons', 'A written verdict'], CALL, '', 'Buzi site intelligence'),
 ('area-scan', 'Area scan', 'The best 20 parcels.', 'We rank a town or corridor for exactly what you want to build.', ['Top 20, ranked for your use', 'A one-page profile of each', 'Full map access on request'], CALL, '', 'Buzi site intelligence'),
 ('watchlist', 'Watchlist', 'Hear about it first.', 'Alerts when a strong parcel sells, is rezoned or gains a competitor.', ['The places you choose', 'Sales and rezoning alerts', 'New competitors nearby'], CALL, '', 'Buzi site intelligence'),
 ('data-centers', 'Data centers', 'Start on the right ground.', 'Power, land and noise screening, from the first site list through the build.', ['Substations and open land', 'Noise screening for neighbors', 'Progress evidence'], CALL, '', 'Data center build'),
 ('ai', 'AI', 'AI that checks its work.', 'Custom AI for your decisions, with the evidence recorded.', ['Built around your question', 'Output checked and logged', 'Clear about what isn’t proven'], CALL, '', 'AI project', ('https://github.com/tahahikmetdkc/gridrelay', 'See our open-source agent'))],
'security': [
 ('assessment', 'Assessment', 'Find the gaps. Fix the right ones.', 'Access, devices, backups, email, exposed services and incident readiness.', ['Findings in priority order', 'A 30/60/90-day plan', 'A plain-language readout for leaders'], '$3,500', 'fixed fee, 50% deposit', 'Security and Risk Assessment'),
 ('training', 'Training', 'Make your team hard to fool.', 'Live sessions built around your company, for staff and for leaders.', ['Spotting scams and fake requests', 'Using AI tools safely', 'Practicing the first hour of an incident'], CALL, '', 'Cybersecurity training'),
 ('vmware', 'VMware', 'Renew, optimize or leave.', 'Your VMware options compared side by side, before the renewal.', ['Inventory and dependencies', 'Every assumption written down', 'A readout for leaders'], '$2,500', 'fixed fee, 50% deposit', 'VMware Options Assessment'),
 ('ai-safety', 'AI safety', 'Use AI. Keep your data.', 'Know which AI tools your staff use and what goes into them.', ['A list of tools in use', 'Clear rules for company data', 'Limits that fit your work'], CALL, '', 'AI security'),
 ('support', 'Ongoing help', 'Keep it fixed.', 'We help carry out the plan, month after month.', ['Managed security', 'VMware-to-Proxmox migration', 'Compliance evidence kept in order'], CALL, '', 'Follow-on security work')],
'automation': [
 ('robotics', 'Robotics', 'Put the robot where it pays.', 'We find the station that limits your whole line, then plan the cell around it.', ['Cell concept', 'Integration and safety plan', 'The business case'], CALL, '', 'Robotics and automation'),
 ('code', 'Control code', 'Same machines. More parts.', 'Shorter cycles, cleaner restarts and fewer nuisance stops.', ['A baseline of today’s line', 'One change at a time', 'Before and after, from your records'], CALL, '', 'Robotics and automation'),
 ('deltav', 'DeltaV', 'A calmer control room.', 'Smart tools for the DeltaV control system.', ['Batch review', 'Alarm load', 'Operator decisions'], CALL, '', 'Robotics and automation'),
 ('lights-out', 'Lights-out', 'Run while you sleep.', 'A staged path from operator-run to unattended shifts.', ['A plan in stages', 'Failure prediction', 'Manual fallback at every step'], CALL, '', 'Robotics and automation'),
 ('dental', 'Dental', 'Made to fit.', 'Crown copings for practices and labs, and automation for the repeat work.', ['Crown copings', 'Lab robotics', 'Inspection'], CALL, '', 'Dental solutions')]}

STAGE = {
'regulatory': ('dk', 'Be ready for inspection.', 'Validation, packaging and airflow studies.', '<img class="vis" src="/assets/vials.webp" alt="A row of filled glass vials" width="2400" height="1000">', 'Regulatory gap review'),
'decisions': ('dk map', 'Know before you build.', 'Land, power, traffic and risk on one map.', '<img class="vis" src="/assets/map.webp" alt="Veches site map of central Massachusetts, with the best places glowing" width="1800" height="1100">', 'Buzi site intelligence'),
'security': ('lt', 'Find it before they do.', 'Cybersecurity assessments and training.', '<img class="vis lock" src="/assets/lock.webp" alt="A steel padlock" width="1500" height="1300">', 'Security and Risk Assessment'),
'automation': ('lt', 'Make more. Spend less.', 'Robots and control code for the line you own.', '<canvas class="vis" data-v="robot" role="img" aria-label="A white robot arm moving green boxes to a conveyor"></canvas>', 'Robotics and automation')}
NAME = {'regulatory': 'Regulatory', 'decisions': 'Decision Intelligence', 'security': 'Cybersecurity', 'automation': 'Automation'}

def tile(k, tag, links, cls=''):
    c, t, p, vis, need = STAGE[k]
    top = f'<{tag}>{NAME[k]}</{tag}><p class="big">{t}</p>' if tag == 'h2' else f'<{tag}>{t}</{tag}><p>{p}</p>'
    return f'<section class="tile {c} {cls}"><div class="say rise">{top}<div class="go">{links}</div></div>{vis}</section>'

def tablist(label, items):
    return f'<div class="seg" role="tablist" aria-label="{label}" hidden>' + ''.join(f'<button role="tab" id="t-{i}" aria-controls="{i}">{n}</button>' for i, n in items) + '</div>'

def jobs(k, title):
    o = f'<section class="sec jobs" id="services"><h2>{title}</h2>' + tablist('Services', [(j[0], j[1]) for j in JOBS[k]])
    for j in JOBS[k]:
        x = f'<a class="more" href="{j[8][0]}">{j[8][1]}</a>' if len(j) > 8 else ''
        o += (f'<div class="panel" role="tabpanel" id="{j[0]}" aria-labelledby="t-{j[0]}"><div class="job"><div><h3>{j[2]}</h3><p>{j[3]}</p><p class="price">{j[5]}{f"<small>{j[6]}</small>" if j[6] else ""}</p>'
              f'<div class="go"><a class="btn" href="#contact" data-need="{e(j[7])}">Get a quote</a>{x}</div></div><ul aria-label="What you get">' + ''.join(f'<li>{g}</li>' for g in j[4]) + '</ul></div></div>')
    return o

NEEDS = ['Not sure yet', 'Regulatory gap review', 'Validation and qualification', 'Smoke study', 'Buzi site intelligence', 'Full map access', 'Buzi Watch membership', 'Data center build', 'AI project', 'Security and Risk Assessment', 'Cybersecurity training', 'VMware Options Assessment', 'AI security', 'Follow-on security work', 'Robotics and automation', 'Dental solutions']
SHOW = {'Buzi site intelligence': 'Site report, scan or watchlist', 'Buzi Watch membership': 'Monthly town updates', 'Follow-on security work': 'Ongoing security help'}
CONTACT = '''<section class="sec talk" id="contact"><div><h2>Tell us what you need.</h2><p>A 20-minute call. Then a written scope and a price.</p><a class="more" href="mailto:info@vechesllc.com">info@vechesllc.com</a></div>
<form id="lead"><div class="two"><label>Name<input id="f-name" name="name" autocomplete="name" required></label><label>Company<input id="f-org" name="organization" autocomplete="organization" required></label></div>
<label>Work email<input id="f-email" type="email" name="email" autocomplete="email" required></label><label>I need help with<select id="f-need" name="need">''' + ''.join(f'<option value="{e(n)}">{SHOW.get(n, n)}</option>' for n in NEEDS) + '''</select></label>
<label>Anything we should know<textarea id="f-notes" name="notes" rows="4"></textarea></label><button class="btn">Write the email</button><p id="note" role="status">Opens your email app with this filled in. Please leave out passwords.</p></form></section>'''

DIR = ''.join(f'<div><h3>{NAME[k]}</h3>' + ''.join(f'<a href="/{k}/#{x[0]}">{x[1]}</a>' for x in JOBS[k]) + '</div>' for k, _ in TABS) + '<div><h3>Veches</h3><a href="/map/">Site map</a><a href="/map/#coverage">US and Europe</a><a href="/map/#watch">Town updates</a><a href="/app/">Get the app</a><a href="mailto:info@vechesllc.com">Email us</a></div>'

def page(path, title, desc, body, scripts='', tools=False, cur=None, contact=True, foot=''):
    nav = ''.join(f'<a href="/{k}/"{" aria-current=page" if k == cur else ""}>{n}</a>' for k, n in TABS)
    url = 'https://vechesllc.com/' + (path + '/' if path else '')
    ld = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Veches LLC","url":"https://vechesllc.com/","logo":"https://vechesllc.com/assets/icon-512.png","email":"info@vechesllc.com","areaServed":["US","Europe"]}</script>' if not path else ''
    local = f'<div class="sub-bar"><a class="name" href="/{cur}/">{NAME[cur]}</a><a href="/{cur}/#services">Services</a><a class="btn" href="#contact">Get a quote</a></div>' if cur else ''
    cta = '#contact' if contact else '/#contact'
    h = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:image" content="https://vechesllc.com/assets/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon-192.png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#ffffff"><meta name="apple-mobile-web-app-title" content="Veches">
{'<link rel="stylesheet" href="/tools.css">' if tools else ''}<link rel="stylesheet" href="/site.css">{ld}</head>
<body{"" if cur else " class=home-page"}><a class="skip" href="#main">Skip to content</a>
<header class="bar"><a class="brand" href="/">Veches</a><nav aria-label="Services">{nav}</nav><a class="ask-link" href="{cta}">Contact</a></header>{local}
<main id="main">{body}{CONTACT if contact else ''}</main>
<footer><div class="dir">{DIR}</div>{foot}<p>Copyright © 2026 Veches LLC</p></footer>
{scripts}<script src="/site.js"></script></body></html>
'''
    d = ROOT / path; d.mkdir(exist_ok=True); (d / 'index.html').write_text(h)

T = (ROOT / 'src/tools.html').read_text(); tool = lambda n: T.split(f'<!--{n}-->')[1].split('<!--/-->')[0]
more = lambda k: f'<a class="btn" href="/{k}/">Learn more</a><a class="btn out" href="#contact" data-need="{e(STAGE[k][4])}">Get a quote</a>'
quote = lambda k: f'<a class="btn" href="#contact" data-need="{e(STAGE[k][4])}">Get a quote</a><a class="btn out" href="#services">See services</a>'

start = [('/security/#assessment', 'Cybersecurity', 'Security assessment', 'Your risks, ranked, with a 90-day plan.', '$3,500'), ('/security/#training', 'Cybersecurity', 'Security training', 'A live session for your team.', ''), ('/security/#vmware', 'Cybersecurity', 'VMware options', 'Renew, optimize or leave. Compared.', '$2,500'),
         ('/decisions/#site-report', 'Decisions', 'Site report', 'One parcel. One written verdict.', ''), ('/regulatory/#gap-review', 'Regulatory', 'Gap review', 'Where you stand against the rules.', ''), ('/regulatory/#smoke', 'Regulatory', 'Smoke study', 'See how air really moves.', '')]
rail = '<section class="gal"><div class="head rise"><h2>Easy places to start.</h2></div><div class="rail" tabindex="0" role="group" aria-label="Services to start with">' + ''.join(f'<a class="card" href="{u}"><small>{c}</small><h3>{t}</h3><p>{p}</p><b>{m or "Get a quote"}</b></a>' for u, c, t, p, m in start) + '</div><div class="arrows"><button aria-label="Previous">‹</button><button aria-label="Next">›</button></div></section>'
page('', 'Veches: decide with evidence', 'Regulatory, decision intelligence, cybersecurity and automation services, with the evidence to back them.',
 '<h1 class="vh">Veches: regulatory, decision intelligence, cybersecurity and automation services</h1>' + tile('regulatory', 'h2', more('regulatory'), 'first') + tile('automation', 'h2', more('automation')) +
 '<div class="pair">' + tile('decisions', 'h2', more('decisions')) + tile('security', 'h2', more('security')) + '</div>' + rail)
page('regulatory', 'Regulatory and validation services | Veches', 'Gap reviews, computer system validation, packaging validation, SAVI, IQ/OQ/PQ and filmed smoke studies.',
 tile('regulatory', 'h1', quote('regulatory'), 'lead') + jobs('regulatory', 'Choose what you need to prove.') + '<p class="fine">Advisory support. Not a certification or legal advice.</p></section>', cur='regulatory')
page('decisions', 'Decision intelligence and site reports | Veches', 'Site reports, area scans, watchlists, data center screening and custom AI for better decisions.',
 tile('decisions', 'h1', '<a class="btn" href="/map/">Try the map</a><a class="btn out" href="#services">See services</a>', 'lead') + jobs('decisions', 'Choose the decision.') + '<p class="fine">Scores come from open data and models. Not an appraisal or investment advice. Licensed engineering stays with your design team.</p></section>', cur='decisions')
page('security', 'Cybersecurity assessments and training | Veches', 'Fixed-fee security assessments, staff training, VMware options and safe use of AI, in plain language.',
 tile('security', 'h1', quote('security'), 'lead') + jobs('security', 'Assess. Train. Keep it fixed.') + '<p class="fine">No active testing without your written authorization. An assessment is not a compliance certification.</p></section>' + tool('check'),
 '<script src="/check.js"></script>', True, 'security')
page('automation', 'Robotics and factory automation | Veches', 'Robot cells, control code, DeltaV tools, lights-out shifts and dental lab automation.',
 tile('automation', 'h1', quote('automation'), 'lead') + jobs('automation', 'Choose where to start.') + '</section>', cur='automation', foot='<p>DeltaV is a trademark of Emerson. Veches is independent and not affiliated with or endorsed by Emerson.</p>')
page('map', 'Free site map tool | Veches', 'Say what you want to build and see the best places. Free within 30 km of Worcester, Massachusetts.', tool('map'),
 '<script src="/map.js"></script><script src="/coverage.js"></script><script src="/watch.js"></script>', True, 'decisions', foot='<p>Map data: Overture Maps Foundation, OpenStreetMap contributors, FHWA HPMS 2024. Rental data: Inside Airbnb, CC BY 4.0.</p>')
page('app', 'Get the Veches app', 'Put Veches on your phone or computer, free.', '''<section class="sec"><h2>Veches on your phone.</h2><p class="sub">Free. No account.</p><div class="phone">
<div><h3>iPhone and iPad</h3><ol><li>Open vechesllc.com in Safari</li><li>Tap Share</li><li>Tap Add to Home Screen</li></ol></div>
<div><h3>Android</h3><ol><li>Open vechesllc.com in Chrome</li><li>Open the three-dot menu</li><li>Tap Add to Home screen, then Install</li></ol></div>
<div><h3>Computer</h3><p>In Chrome or Edge, use the install icon in the address bar.</p><button class="btn" id="install" hidden>Install Veches</button><p id="appmsg" role="status"></p></div></div></section>''', contact=False)
urls = ''.join(f'<url><loc>https://vechesllc.com/{p}</loc><lastmod>2026-12-24</lastmod></url>' for p in ['', 'regulatory/', 'decisions/', 'security/', 'automation/', 'map/', 'app/'])
(ROOT / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>\n')
