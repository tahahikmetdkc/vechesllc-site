"""The economy map on the home page: stops, what moves between them, and how Veches helps at each one."""
# id: name, one line, contact topic, three ways to help (title, small text, link)
import field as FD
STOPS = {
'drill': ('Drilling', 'Keep the rig supplied and running.', 'Oil and gas', [('Rig supply plan', 'Trucks, crews and parts in the right order', '/decisions/#planning'), ('Fewer breakdowns', 'Early warnings for pumps and drives', '/automation/#maintenance'), ('Pressure control', 'Try the demo', '/demos/#pressure')]),
'logistics': ('Logistics', 'Move oil, parts and goods for less.', 'Logistics', [('Shorter routes', 'Try the demo', '/demos/#routes'), ('Right-size pipes', 'Try the demo', '/demos/#pipe'), ('Stop fake invoices', 'Try the demo', '/demos/#invoice')]),
'refinery': ('Refinery', 'Automate it. Keep it safe.', 'Oil and gas', [('Control code', 'Fewer stops and false alarms', '/automation/#code'), ('DeltaV tools', 'Easier screens and faster fixes', '/automation/#deltav'), ('Plant security', 'Protect controls without stopping them', '/security/#plant-security')]),
'gas': ('Gas station', 'Right stock. Safe payments.', 'Plan for my business', [('Stock and orders', 'Try the demo', '/demos/#order'), ('Cybersecurity', 'Pumps, cards and cameras', '/security/#assessment'), ('Gas station plan', 'Pick what you need', '/industries/#gas-station')]),
'vials': ('Glass vials', 'Every vial clean, whole and counted.', 'Robotics and automation', [('See every defect', 'Inspection setup and proof', '/regulatory/#inspection'), ('Find scratches', 'Try the demo', '/demos/#surface'), ('Robot handling', 'Put the robot where it pays', '/automation/#robotics')]),
'pharma': ('Pharma', 'Fill it sterile. Prove it.', 'Drug product filler automation', [('Robotic filling', 'Fewer stops and rejects', '/automation/#fillers'), ('FDA and validation', 'Letters, new plants and transfers', '/regulatory/'), ('Faster investigations', 'Every fact linked to its source', '/decisions/#investigations')]),
'clinic': ('Clinics', 'More time for patients.', 'Plan for my business', [('Safe AI', 'Less paperwork, private records', '/security/#ai-safety'), ('Crowns and copings', 'Dental design and orders', '/dental/'), ('Clinic plan', 'Pick what you need', '/industries/#clinic')]),
'turbine': ('Power plant', 'Keep the turbine turning.', 'Energy', [('Failure warnings', 'Heat, vibration and run hours', '/automation/#maintenance'), ('Live monitoring', 'See drift before it trips', '/decisions/#monitoring'), ('Control security', 'Protect the systems that run it', '/security/#plant-security')]),
'lines': ('Power lines', 'Find the weak spot first.', 'Energy', [('Hear a fault early', 'Try the demo', '/demos/#line'), ('Maintenance plan', 'Worst lines first', '/automation/#maintenance'), ('Land and routes', 'Scan an area on the map', '/decisions/#area-scan')]),
'storage': ('Energy storage', 'Charge low. Use it at the peak.', 'Energy', [('Cut the peak', 'Try the demo', '/demos/#power'), ('Predict energy use', 'Try the demo', '/demos/#energy'), ('Control security', 'Protect the systems that run it', '/security/#plant-security')]),
'ev': ('EV charging', 'Put chargers where drivers stop.', 'Energy', [('Find busy roads', 'Open the map', '/map/?q=EV+charging+with+heavy+traffic'), ('Lower peak charges', 'Try the demo', '/demos/#power'), ('Cybersecurity', 'Chargers, apps and payments', '/security/#assessment')]),
'chips': ('GPU and TPU factory', 'More good chips from every wafer.', 'Robotics and automation', [('Find tiny defects', 'Try the demo', '/demos/#spots'), ('Find the bad step', 'Try the demo', '/demos/#factory'), ('Lights-out shifts', 'Run safely with nobody there', '/automation/#lights-out')]),
'data': ('Data center', 'Power it, cool it, protect it.', 'Data center build', [('Find a site', 'Power, land and noise', '/decisions/#data-centers'), ('Cut the peak', 'Try the demo', '/demos/#power'), ('Cloud security', 'Who can reach what', '/security/#cloud')]),
'shops': ('Shops', 'Stock what sells.', 'Plan for my business', [('What to order', 'Try the demo', '/demos/#order'), ('Spot stolen accounts', 'Try the demo', '/demos/#security'), ('Shop plan', 'Pick what you need', '/industries/#retail')]),
'materials': ('Steel, cement and glass', 'More output, less waste.', 'Robotics and automation', [('Best run order', 'Try the demo', '/demos/#schedule'), ('Find surface flaws', 'Try the demo', '/demos/#surface'), ('Safer floor', 'Hands-on training', '/training/#floor')]),
'build': ('Construction', 'Fix it on screen, not on site.', 'Planning and optimization', [('Find clashes', 'Try the demo', '/demos/#files'), ('Crew and job plans', 'A new plan when things change', '/decisions/#planning'), ('Construction plan', 'Pick what you need', '/industries/#construction')]),
'farm': ('Farm', 'Grow more. Waste less.', 'Farm technology', []),
'food': ('Food plant', 'Clean, packed and traceable.', 'Food tracking', []),
'homes': ('Homes', 'Build where people want to live.', 'Buzi site intelligence', [('Is it worth buying?', 'One parcel, one verdict', '/decisions/#site-report'), ('Predict energy use', 'Try the demo', '/demos/#energy'), ('Town updates', 'Hear about changes first', '/map/#watch')])}
TOP = {'farm': 0.275, 'food': 0.204, 'build': 0.144, 'chips': 0.284, 'clinic': 0.299, 'data': 0.226, 'drill': 0.107, 'ev': 0.234, 'gas': 0.338, 'homes': 0.094, 'lines': 0.183, 'logistics': 0.4, 'materials': 0.138, 'pharma': 0.284, 'refinery': 0.079, 'shops': 0.289, 'storage': 0.359, 'turbine': 0.179, 'vials': 0.207}   # where each drawing starts, as a share of its height
# from, to, what moves, kind (o oil, p power, g goods)
SHORT = {'materials': 'Materials', 'chips': 'GPU factory'}   # names that fit a phone
LINKS = [('drill', 'logistics', 'Crude oil', 'o'), ('drill', 'turbine', 'Natural gas', 'o'), ('logistics', 'refinery', 'Crude oil', 'o'), ('refinery', 'gas', 'Fuel', 'o'), ('refinery', 'materials', 'Fuel', 'o'), ('refinery', 'vials', 'Furnace fuel', 'o'), ('refinery', 'pharma', 'Ingredients', 'o'),
 ('turbine', 'lines', 'Electricity', 'p'), ('lines', 'storage', 'Electricity', 'p'), ('storage', 'ev', 'Power', 'p'), ('storage', 'materials', 'Power', 'p'), ('storage', 'chips', 'Power', 'p'), ('storage', 'data', 'Power', 'p'),
 ('materials', 'build', 'Steel, cement, glass', 'g'), ('vials', 'pharma', 'Vials', 'g'), ('chips', 'data', 'Chips', 'g'), ('data', 'chips', 'AI', 'g'), ('build', 'vials', 'New plants', 'g'), ('build', 'chips', 'New plants', 'g'),
 ('pharma', 'clinic', 'Medicine', 'g'), ('data', 'shops', 'Online orders', 'g'), ('build', 'homes', 'Buildings', 'g'), ('build', 'clinic', 'Buildings', 'g'), ('build', 'shops', 'Buildings', 'g'),
 ('refinery', 'farm', 'Fuel and fertilizer', 'o'), ('pharma', 'farm', 'Animal medicine', 'g'), ('clinic', 'farm', 'Vet care', 'g'), ('data', 'food', 'Forecasts', 'g'), ('farm', 'food', 'Crops and milk', 'g'), ('food', 'shops', 'Food', 'g')]

def rounded(pts, r):
    """A line with soft corners through the given points."""
    d = f'M{pts[0][0]:g} {pts[0][1]:g}'
    for a, b, c in zip(pts, pts[1:], pts[2:]):
        def off(p, q, k):
            n = max(abs(q[0] - p[0]), abs(q[1] - p[1])); k = min(k, n / 2)
            return p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n
        s, t = off(b, a, r), off(b, c, r)
        d += f'L{s[0]:g} {s[1]:g}Q{b[0]:g} {b[1]:g} {t[0]:g} {t[1]:g}'
    return d + f'L{pts[-1][0]:g} {pts[-1][1]:g}'

class Board:
    """Places stops on a grid and draws arrows between them."""
    def __init__(s, w, img, label, at):
        s.w, s.label, s.at, s.paths, s.words = w, label, at, [], []; s.img = img
    def size(s, k): return s.at[k][2] if len(s.at[k]) > 2 else s.img
    def top(s, k): x, y = s.at[k][:2]; return x, y + s.size(k) * 672 / 732 * TOP[k] - 9
    def foot(s, k): x, y = s.at[k][:2]; return x, y + s.size(k) * 672 / 732 + s.label
    def side(s, k, d, dy=0): x, y = s.at[k][:2]; w = s.size(k); return x + d * w * .468 , y + w * 672 / 732 * .693 + dy
    def line(s, kind, pts, ids, r=22, head=True): s.paths.append((kind, rounded(pts, r), ids, head))
    def word(s, t, x, y, ids=None): s.words.append((t, x, y, ids or s.paths[-1][2]))
    def across(s, a, b, kind, t='', dy=0, ty=-11):
        d = 1 if s.at[b][0] > s.at[a][0] else -1
        p, q = s.side(a, d, dy), s.side(b, -d, dy); s.line(kind, [p, (q[0] - d * 5, q[1])], f'{a}-{b}')
        if t: s.word(t, (p[0] + q[0]) / 2, p[1] + ty)

def wide():
    x = [124, 372, 620, 868, 1116]; y = [64, 354, 644, 934]
    at = {'drill': (x[0], y[0]), 'logistics': (x[1], y[0]), 'lines': (x[3], y[0]), 'turbine': (x[4], y[0]), 'gas': (x[0], y[1]), 'refinery': (x[1], y[1]), 'materials': (x[2], y[1]), 'storage': (x[3], y[1]), 'ev': (x[4], y[1]),
          'pharma': (x[0], y[2]), 'vials': (x[1], y[2]), 'build': (x[2], y[2]), 'chips': (x[3], y[2]), 'data': (x[4], y[2]), 'farm': (x[0], y[3]), 'food': (x[4], y[3]), 'clinic': (x[1], y[3]), 'homes': (x[2], y[3]), 'shops': (x[3], y[3])}
    b = Board(1240, 210, 34, at); b.h = 1216
    a, c = b.top('drill'), b.top('turbine'); b.line('o', [a, (a[0], 26), (c[0], 26), c], 'drill-turbine', 26); b.word('Natural gas', 620, 26)
    b.across('drill', 'logistics', 'o', 'Crude oil'); b.across('turbine', 'lines', 'p', 'Electricity')
    for p, q, k in (('logistics', 'refinery', 'o'), ('lines', 'storage', 'p'), ('refinery', 'vials', 'o'), ('storage', 'chips', 'p'), ('materials', 'build', 'g'), ('build', 'homes', 'g')): b.line(k, [b.foot(p), b.top(q)], f'{p}-{q}')
    b.across('refinery', 'gas', 'o', 'Fuel'); b.across('refinery', 'materials', 'o', 'Fuel'); b.across('storage', 'materials', 'p', 'Power'); b.across('storage', 'ev', 'p', 'Power')
    for p, q, k, t in (('refinery', 'pharma', 'o', 'Ingredients'), ('storage', 'data', 'p', 'Power')):
        f, g = b.foot(p), b.top(q); m = f[1] + 16; b.line(k, [(f[0], f[1]), (f[0], m), (g[0], m), g], f'{p}-{q}'); b.word(t, (f[0] + g[0]) / 2, m)
    b.across('vials', 'pharma', 'g', 'Vials'); b.across('chips', 'data', 'g', 'Chips', -5, -11); b.across('data', 'chips', 'g', 'AI', 9, 13); b.across('build', 'vials', 'g', 'New plants'); b.across('build', 'chips', 'g', 'New plants')
    for p, q, t in (('pharma', 'clinic', 'Medicine'), ('data', 'shops', 'Online orders')):
        f, g = b.foot(p), b.top(q); m = f[1] + 24; b.line('g', [f, (f[0], m), (g[0], m), g], f'{p}-{q}'); b.word(t, (f[0] + g[0]) / 2, m)
        u = b.foot('build'); b.line('g', [u, (u[0], m), (g[0], m), g], f'build-{q}'); b.word('Buildings', (u[0] + g[0]) / 2, m)
    b.line('g', [b.foot('pharma'), b.top('farm')], 'pharma-farm'); b.line('g', [b.foot('data'), b.top('food')], 'data-food'); b.across('clinic', 'farm', 'g', 'Vet care'); b.across('food', 'shops', 'g', 'Food')
    f, g = b.foot('farm'), b.foot('food'); b.line('g', [(f[0], f[1]), (f[0], f[1] + 30), (g[0], f[1] + 30), (g[0], g[1] + 2)], 'farm-food', 26); b.word('Crops and milk', 620, f[1] + 30)
    return b

def tall():
    L, C, R = 72, 195, 318; l, r = 104, 286; y = [10, 204, 398, 610, 786, 962, 1138, 1314]
    at = {'drill': (l, y[0], 150), 'turbine': (r, y[0], 150), 'logistics': (l, y[1], 150), 'lines': (r, y[1], 150), 'refinery': (l, y[2], 150), 'storage': (r, y[2], 150), 'gas': (L, y[3]), 'materials': (C, y[3]), 'ev': (R, y[3]),
          'vials': (L, y[4]), 'build': (C, y[4]), 'chips': (R, y[4]), 'pharma': (L, y[5]), 'data': (R, y[5]), 'clinic': (L, y[6]), 'homes': (C, y[6]), 'shops': (R, y[6]), 'farm': (L, y[7]), 'food': (R, y[7])}
    b = Board(390, 112, 25, at); b.h = 1452
    b.across('drill', 'turbine', 'o', 'Gas')
    for p, q, k in (('drill', 'logistics', 'o'), ('logistics', 'refinery', 'o'), ('turbine', 'lines', 'p'), ('lines', 'storage', 'p'), ('materials', 'build', 'g'), ('vials', 'pharma', 'g'), ('chips', 'data', 'g'), ('pharma', 'clinic', 'g'), ('data', 'shops', 'g'), ('build', 'homes', 'g'), ('clinic', 'farm', 'g')): b.line(k, [b.foot(p), b.top(q)], f'{p}-{q}')
    b.line('g', [b.top('food'), b.foot('shops')], 'food-shops'); b.across('farm', 'food', 'g')
    for p, k, side, far, gut, down in (('refinery', 'o', 'gas', 'pharma', 133.5, 'vials'), ('storage', 'p', 'ev', 'data', 256.5, 'chips')):
        f = b.foot(p); m = f[1] + 14
        for q in (side, 'materials'): g = b.top(q); b.line(k, [f, (f[0], m), (g[0], m), g], f'{p}-{q}', 12)
        for q in (down, far): g = b.top(q); n = b.at[q][1] - 9; b.line(k, [f, (f[0], m), (gut, m), (gut, n), (g[0], n), g], f'{p}-{q}', 12)
    f = b.foot('build')
    for q in ('clinic', 'shops'): g = b.top(q); n = b.at[q][1] - 9; b.line('g', [f, (f[0], n), (g[0], n), g], f'build-{q}', 12)
    return b

def svg(b, cls):
    s = lambda c: ''.join(f'<path class="{k}" d="{d}" data-l="{i}"{f""" marker-end="url(#{cls}-{k})" """ if head and c == "ln" else ""}/>' for k, d, i, head in b.paths)
    mk = ''.join(f'<marker id="{cls}-{k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="{k}" d="M1.5 1.2 8 5 1.5 8.8"/></marker>' for k in 'opg')
    return f'<svg class="{cls}" viewBox="0 0 {b.w} {b.h}" aria-hidden="true"><defs>{mk}</defs><g class="ln">{s("ln")}</g><g class="fl">{s("fl")}</g></svg>'

def html():
    W, N = wide(), tall(); pc = lambda v, t: f'{100 * v / t:.3f}%'
    def pos(k):
        a, n = W.at[k], N.at[k]
        return f'--x:{pc(a[0], W.w)};--y:{pc(a[1], W.h)};--w:{pc(W.size(k), W.w)};--mx:{pc(n[0], N.w)};--k:{n[1] / N.h:.5f};--mw:{pc(N.size(k), N.w)}'
    stops = ''.join(f'<a class="stop" href="/industries/{FD.F[k][0]}/" data-e="{k}" style="{pos(k)}"><img src="/assets/e-{k}.webp" alt="" width="732" height="672"><b>{f"""<span class="lg">{v[0]}</span><span class="sm" aria-hidden="true">{SHORT[k]}</span>""" if k in SHORT else v[0]}</b></a>' for k, v in STOPS.items())
    words = ''.join(f'<span style="left:{pc(x, W.w)};top:{pc(y, W.h)}" data-l="{i}">{t}</span>' for t, x, y, i in W.words)
    return (f'<section class="eco" id="economy"><h1>Industries we support.</h1><p class="lead2">Click yours. See the machines, the plan and the price.</p>'
      f'<div class="board">{svg(W, "wd")}{svg(N, "tl")}<div class="words" aria-hidden="true">{words}</div><div class="begin"><a href="/industries/drilling/"><i class="o"></i>Follow the oil</a><a href="/industries/power-plants/"><i class="p"></i>Follow the power</a><a href="/industries/farms/"><i class="g"></i>Follow the food</a></div>{stops}</div>'
      '<p class="unsure">Not on the map? <a href="/industries/">See all businesses</a> or <a href="#contact" data-need="Not sure yet">send us a message</a></p></section>')
