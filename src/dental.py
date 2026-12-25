"""The /dental/ page: crown and coping design, ordering, supplies and printing. Sample numbers live in dental.js."""
import math
from photos import img
import field as FD
def arch():
    """32 teeth in two arches. Universal numbers with FDI numbers beside them."""
    o = ''
    for n in range(1, 33):
        up = n <= 16; i = n - 1 if up else 32 - n          # 0..15 from the patient's right
        t = math.pi * (1 - (i + .5) / 16)
        x, y = 210 + 172 * math.cos(t), (196 - 160 * math.sin(t)) if up else (244 + 160 * math.sin(t))
        q = (1 if n <= 8 else 2) if up else (3 if n <= 24 else 4)
        fdi = q * 10 + {1: 9 - n, 2: n - 8, 3: 25 - n, 4: n - 24}[q]
        r = 15 if i in (0, 1, 2, 13, 14, 15) else 13 if i in (3, 4, 11, 12) else 12
        o += f'<g class="th" role="button" tabindex="{0 if n == 1 else -1}" aria-pressed="{"true" if n == 30 else "false"}" data-n="{n}" data-f="{fdi}" aria-label="Tooth {n}, FDI {fdi}"><circle cx="{x:.1f}" cy="{y:.1f}" r="{r}"/><text x="{x:.1f}" y="{y + 4:.1f}">{n}</text></g>'
    return f'<svg class="arch" viewBox="14 12 392 416" role="group" aria-label="Pick teeth">{o}<text class="cap" x="210" y="180">Upper</text><text class="cap" x="210" y="270">Lower</text></svg>'
def live(extra=''):
    return f'<div class="crown"><canvas data-v="crown" role="img" aria-label="A dental crown lifted above its coping and the prepared tooth. Drag to turn it."></canvas><span class="tag">Crown</span><span class="tag">Coping</span><span class="tag">Prepared tooth</span>{extra}</div>'
CARDS = [('clinic', 'Design', 'Crowns and copings drawn from your scan. The dentist approves each one.', 'A scanner and a crown on a screen'), ('desk', 'Orders', 'Dentists order in a minute. Labs see every case in one list.', 'An order list on a tablet with boxed cases'),
         ('veneers', 'Supplies', 'Resin, ceramic and metal reordered before you run out.', 'Shelves of dental materials with one marked low'), ('dentallab', 'Printing', 'Full plates, planned around your printers and your deadlines.', 'A dental 3D printer with finished crowns and copings')]
PRINTERS = [('Resin', 'Light-cured crowns, in layers thinner than a hair.'), ('Ceramic', 'Zirconia, printed soft and fired hard.'), ('Metal', 'Cobalt-chrome copings, melted from powder.'), ('Mill', 'Already have one? It works in the same queue.')]
pick = lambda n, items, on: f'<div class="who" role="group" aria-label="{n}">' + ''.join(f'<button data-{n.lower().split()[0]}="{k}" aria-pressed="{"true" if k == on else "false"}">{t}</button>' for k, t in items) + '</div>'
rng = lambda i, n, a, b, v: f'<div class="dc"><label for="x-{i}">{n}<output id="x-{i}-o"></output></label><input type="range" id="x-{i}" min="{a}" max="{b}" value="{v}"></div>'
def html():
    return f'''<section class="top"><h1>Crowns and copings, made to fit.</h1><p>Design, ordering, supplies and 3D printing in one place. For dentists and labs.</p></section>
<section class="stage3">{live()}<div class="dc open"><label for="x-open">Put it together<span>Take it apart</span></label><input type="range" id="x-open" min="0" max="100" value="75"></div>
<div class="go"><a class="btn" href="#order">Try an order</a><a class="btn out" href="#contact" data-need="Dental order software">Get this for my lab</a></div></section>
<section class="sec order" id="order"><h2>From order to delivery.</h2><p class="sub">Try the software with sample numbers.</p>
<div class="seg" role="tablist" aria-label="Dental tools" hidden><button role="tab" id="t-t-order" aria-controls="t-order">Order</button><button role="tab" id="t-t-supply" aria-controls="t-supply">Supplies</button><button role="tab" id="t-t-print" aria-controls="t-print">Printing</button></div>
<div class="panel" role="tabpanel" id="t-order" aria-labelledby="t-t-order"><div class="desk"><div class="odr"><div><h3>Pick the teeth</h3>{pick('Number style', [('u', 'US numbers'), ('f', 'FDI numbers')], 'u')}{arch()}</div>
<div><h3>Choose the work</h3>{pick('Kind', [('crown', 'Crown'), ('coping', 'Coping'), ('both', 'Both')], 'both')}{pick('Material', [('zirconia', 'Zirconia'), ('resin', 'Printed resin'), ('metal', 'Cobalt-chrome')], 'metal')}{rng('days', 'Needed in', 1, 14, 6)}<div aria-live="polite"><p class="dres" id="o-big"></p><p id="o-say"></p></div><ol class="route" id="o-route"></ol><button class="btn" id="o-send">Send this request</button></div></div></div></div>
<div class="panel" role="tabpanel" id="t-supply" aria-labelledby="t-t-supply"><div class="desk"><h3>Never stop for a missing bottle</h3><div class="knobs"><div>{rng('jobs', 'Orders a day', 5, 80, 24)}{rng('lead', 'Supplier takes', 1, 14, 5)}</div><div aria-live="polite"><p class="dres" id="s-big"></p><p id="s-say"></p></div></div><div class="stock" id="s-list"></div></div></div>
<div class="panel" role="tabpanel" id="t-print" aria-labelledby="t-t-print"><div class="desk"><h3>Know when it will be done</h3>{pick('Printer type', [('resin', 'Resin'), ('ceramic', 'Ceramic'), ('metal', 'Metal')], 'resin')}<div class="knobs"><div>{rng('units', 'Units to print', 5, 160, 60)}{rng('mach', 'Printers', 1, 6, 2)}{rng('shift', 'Hours you run', 8, 24, 10)}</div><div aria-live="polite"><p class="dres" id="p-big"></p><p id="p-say"></p></div></div><div class="plates" id="p-plates" role="img"></div></div></div>
<p class="fine">Sample numbers, not a live order. Nothing is made until a dentist approves the design. Materials must be cleared for their use where the patient is treated.</p></section>
<section class="sec about parts"><h2>Four jobs. One system.</h2><div class="quad">''' + ''.join(f'<article>{img(i)}<h3>{t}</h3><p>{d}</p></article>' for i, t, d, a in CARDS) + '''</div></section>
''' + FD.machines(['midas', 'form4b', 'asiga'], 'Printers we’d put in your office.') + '''<section class="sec about parts"><h2>Works with the printer you choose.</h2><p class="sub">We plan the materials, settings and checks around it.</p><div class="quad">''' + ''.join(f'<article><h3>{t}</h3><p>{d}</p></article>' for t, d in PRINTERS) + '''</div>
<p class="fine">New in 2026: researchers at UT Dallas cut <a href="https://scitechdaily.com/the-crown-jewel-of-dentistry-breakthrough-tech-could-transform-tooth-repair/">a slow heating step for printed zirconia to under 30 minutes</a>. It isn’t on sale yet, so we plan for it without promising it.</p>
<p class="go"><a class="btn" href="#contact" data-need="Crowns or copings">Order crowns or copings</a><a class="btn out" href="#contact" data-need="Dental order software">Get the software</a></p></section>''' + FD.prices('small', 'Dental order software') + FD.payback(['midas'])
