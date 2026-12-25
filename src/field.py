"""Industry pages: photo, what we do, machines, how they go in, price, payback. One page per stop on the home map, plus car plants."""
from photos import P, img
# machine: name, what it does, published price, source name, source link, photo, price used by the payback box
M = {
'sensors': ('Wireless vibration sensors', 'Stick on a pump or motor and warn you before it fails.', 'About $350 to $400 each, plus about $22 a month', 'Erbessd', 'https://www.erbessd-instruments.com/en/articles/best-vibration-monitoring-systems/', 'gears', 9000),
'drone': ('Thermal inspection drone', 'Finds hot spots on lines, roofs and pipes without a climb.', '$7,199 to $7,849', 'Global Drone HQ', 'https://globaldronehq.com/blogs/guides/dji-matrice-4-price-guide-2026', 'drone', 7849),
'dock': ('Drone in a box', 'Flies the same route every day and lands itself.', 'About $26,400 with the drone', 'Global Drone HQ', 'https://globaldronehq.com/blogs/guides/dji-matrice-4-price-guide-2026', 'drone2', 26400),
'cobot': ('Cobot arm', 'Loads, sorts and packs beside your people.', '$25,000 to $75,000, or $40,000 to $150,000 installed', 'Standard Bots', 'https://standardbots.com/blog/how-much-do-robots-cost', 'cobot', 90000),
'pallet': ('Robot palletizer', 'Stacks boxes and bags all shift.', '$60,000 to $160,000 for a cobot system', 'Standard Bots', 'https://standardbots.com/guides/robotic-palletizing-cost', 'arm', 110000),
'weld': ('Robot welding cell', 'The same weld every time, behind a fence.', '$120,000 to $500,000', 'Automation World', 'https://www.automationworld.com/factory/robotics/article/55369214/robotic-welding-cells-why-the-robot-shouldnt-be-your-first-area-of-focus', 'robots', 250000),
'amr': ('Mobile robot', 'Carries bins and carts, and finds its own way.', '$25,000 to $150,000 each', 'Robotomated', 'https://robotomated.com/learn/cost/how-much-does-a-warehouse-robot-cost-2026', 'amr', 60000),
'fork': ('Self-driving forklift', 'Moves pallets on every shift.', '$65,000 to $110,000', 'Grabarobot', 'https://grabarobot.com/blog/autonomous-forklift-robot-warehouse-2026/', 'forklift', 88000),
'cam': ('AI camera check', 'Looks at every part, not a sample.', '$5,000 to $15,000 for one simple station', 'S. Bhattacharya', 'https://sagnikbhattacharya.com/blog/ai-visual-inspection-cost', 'bottles', 12000),
'vision': ('AI inspection station', 'Several cameras that find small defects at line speed.', '$30,000 to $200,000 installed', 'iFactory', 'https://ifactoryapp.com/ai-vision-camera/ai-vision-inspection-pricing-guide-cost-breakdown', 'line', 90000),
'aoi': ('Optical inspection machine', 'Checks boards and chips for flaws you can’t see.', '$3,000 on a desk to over $200,000 in line', 'Averroes', 'https://averroes.ai/blog/automated-optical-inspection-price', 'wafer', 90000),
'battery': ('Battery storage', 'Charges when power is cheap and covers your peak.', '$430,000 to $660,000 for 2 MWh', 'Sustainable Atlas', 'https://sustainableatlas.org/post/cost-commercial-battery-storage-economics-roi-analysis-2026-1422', 'storage', 545000),
'fast': ('Fast charger', 'Fills a car in minutes, for busy stops.', '$40,000 to over $350,000 a port, installed', 'Qmerit', 'https://qmerit.com/blog/how-much-does-a-commercial-ev-charging-station-cost-the-3-top-factors-to-consider/', 'ev', 150000),
'level2': ('Level 2 charger', 'For cars parked a few hours or overnight.', '$3,500 to $15,000 a port, installed', 'Qmerit', 'https://qmerit.com/blog/how-much-does-a-commercial-ev-charging-station-cost-the-3-top-factors-to-consider/', 'ev2', 9000),
'pump': ('Fuel dispenser', 'New pumps with safer card readers.', '$16,000 to $21,000 each', 'Toast', 'https://pos.toasttab.com/blog/on-the-line/gas-station-equipment', 'gas2', 18500),
'pos': ('Checkout system', 'Sales, stock and payments in one place.', 'From $99 a month for each register', 'SourceForge', 'https://sourceforge.net/software/gas-station-pos', 'pos', 3500),
'cctv': ('Security cameras', 'Covers doors, yards and tills.', '$1,000 to $10,000 for a small site', 'Toast', 'https://pos.toasttab.com/blog/on-the-line/gas-station-equipment', 'screens', 5000),
'station': ('Robotic total station', 'One person marks out a whole floor.', 'From $14,000 to over $20,000', 'Accio', 'https://www.accio.com/biz-cheap/cheapest-robotic-total-station', 'survey', 20000),
'labels': ('Digital shelf labels', 'Change every price from one screen.', '$5 to $20 a label', 'IT Retail', 'https://www.itretail.com/blog/electronic-shelf-labels-cost', 'shelf', 20000),
'micro': ('Cytiva Microcell vial filler', 'A closed, gloveless robot for small sterile batches.', 'Priced by the maker', 'Cytiva', 'https://www.cytivalifesciences.com/en/us/products/items/microcell-vial-filler-p-30416', 'clean', 0),
'sa25': ('Cytiva SA25 workcell', 'Fills vials, syringes and cartridges in one isolator.', 'Priced by the maker', 'Cytiva', 'https://www.cytivalifesciences.com/en/us/insights/why-choose-robotic-processing-for-small-batch-aseptic-filling', 'gown', 0),
'midas': ('SprintRay Midas', 'Prints crowns and small restorations in the office.', '$10,995, or $16,576 with curing and service', 'Formlabs comparison', 'https://dental.formlabs.com/eu/compare/formlabs-form-4b-vs-sprintray-midas/', 'veneers', 16576),
'form4b': ('Formlabs Form 4B', 'An open resin printer for models, guides and temporary crowns.', 'About $9,200 to $12,000 complete', 'SprintRay and Formlabs', 'https://sprintray.com/the-real-cost-of-a-dental-3d-printer-with-sprintray/', 'denture', 12006),
'asiga': ('Asiga Ultra', 'High detail for crowns and lab work.', '$14,990, or $18,000 complete', 'Formlabs comparison', 'https://dental.formlabs.com/compare/formlabs-form-4b-vs-asiga-ultra/', 'crown', 18000),
'steer': ('Autosteer kit', 'Drives straight rows in the tractor you already own.', 'From just under $4,000', 'University of Florida', 'https://nwdistrict.ifas.ufl.edu/phag/?p=49315', 'cab', 4000),
'autokit': ('Self-driving tractor kit', 'Mows and tills with nobody in the cab.', '$65,000 installed, then $10,000 a year', 'Farmers Weekly', 'https://www.fwi.co.uk/machinery/tractors/101-200hp/50k-sabanto-steward-kit-gets-fendt-700s-working-autonomously', 'tractor', 65000),
'agdrone': ('DJI Agras T50 spray drone', 'Sprays wet, steep or tall crops without driving on them.', 'About $24,700 ready to fly', 'Grabarobot', 'https://grabarobot.com/blog/dji-agras-t50-price-guide-2026/', 'agdrone', 24662),
'probe': ('Field water sensors', 'Read the soil and the plant, then say when to water.', '$850 to $1,650 a field', 'Phytech price list', 'https://psc.nebraska.gov/sites/default/files/doc/WaltersAgLLC_PhytechCropWaterOptimizationSensors_AttachmentA_3.pdf', 'probe', 1650),
'milk': ('Milking robot', 'Milks about 60 cows, day and night.', '$140,000 to $200,000 each', 'University of Maine', 'https://extension.umaine.edu/?p=24266', 'milk', 170000),
'collar': ('Cow sensors', 'Tell you which cow is sick or ready to breed.', 'About $200 a cow, plus fees', 'University of Georgia', 'https://site.extension.uga.edu/dairy/2025/03/can-affordable-cameras-be-a-good-alternative-for-individual-behavior-monitoring-in-dairy-cows', 'cows', 24000),
'watch': ('24/7 security watch', 'People and software watching your systems day and night.', '$50 to over $200 a user each month', 'Meriplex', 'https://meriplex.com/managed-security-services-cost-2026/', 'rack', 12000)}
# our price: first check, first project, ongoing
PRICE = {'reg': ('$6,000 to $12,000', '$25,000 to $90,000', '$4,000 to $10,000'), 'heavy': ('$4,000 to $9,000', '$20,000 to $80,000', '$3,000 to $8,000'), 'mid': ('$3,000 to $7,000', '$12,000 to $45,000', '$2,000 to $5,000'), 'farm': ('$1,500 to $4,000', '$5,000 to $30,000', '$500 to $3,000'), 'small': ('$1,500 to $3,500', '$4,000 to $15,000', '$500 to $2,000')}
RATE = 'https://meddeviceguide.com/blog/how-to-choose-medical-device-regulatory-consultant-guide'
# stop id: page, name, headline, line, photo, price group, contact topic, what we do x3 (title, line, link), machines, how it goes in x4
F = {
'drill': ('drilling', 'Drilling', 'Keep the rig running.', 'Supplies on time, fewer breakdowns, safer controls.', 'drill', 'heavy', 'Oil and gas',
 [('Rig supply plans', 'Pipe, mud, fuel and crews in the right order.', '/decisions/#planning'), ('Early warnings', 'Know which pump or drive will fail next.', '/automation/#maintenance'), ('Remote site security', 'Lock down links to every well.', '/security/#plant-security')], ['sensors', 'dock', 'watch'],
 ['We walk the site and list what stops you most.', 'We pick sensors rated for your area and get three quotes.', 'They report to the control screen you already use.', 'Your crew learns what each warning means.']),
'logistics': ('logistics', 'Logistics', 'Move more. Drive less.', 'Routes, robots and paperwork that keep up.', 'logistics', 'mid', 'Logistics',
 [('Better routes', 'Fewer miles, same deliveries.', '/demos/#routes'), ('Warehouse robots', 'Start with the walk your team does most.', '/automation/#robotics'), ('Invoice checks', 'Stop a bad payment before it leaves.', '/demos/#invoice')], ['amr', 'fork', 'pallet'],
 ['We time the walks, lifts and waits in your building.', 'We pick one route for the first robot.', 'It takes jobs from your warehouse system.', 'People and robots practice together before go-live.']),
'refinery': ('refineries', 'Refineries', 'Calmer controls. Fewer stops.', 'Alarms people can act on, and machines that warn you.', 'refinery', 'heavy', 'Oil and gas',
 [('Alarm cleanup', 'Cut the noise so the real one stands out.', '/automation/#deltav'), ('Control code', 'Smoother starts, stops and changes.', '/automation/#code'), ('Plant security', 'Keep the office and the plant apart.', '/security/#plant-security')], ['sensors', 'drone', 'watch'],
 ['We read a month of alarms and stops.', 'We rank machines by what a failure costs.', 'New data feeds your control system, read-only first.', 'Operators test every change before it goes live.']),
'gas': ('gas-stations', 'Gas stations', 'Full tanks. Safe cards.', 'Fuel, stock and payments you can trust.', 'gas', 'small', 'Plan for my business',
 [('Fuel and stock orders', 'Order from real demand, not by feel.', '/demos/#stock'), ('Pump and card security', 'Find skimmers and weak passwords.', '/security/#assessment'), ('Pick a location', 'Compare traffic, rivals and land.', '/decisions/#site-report')], ['pump', 'pos', 'cctv'],
 ['We check pumps, tills, tanks and Wi-Fi in one visit.', 'We match the system to your fuel brand’s rules.', 'Pumps, store and stock report to one screen.', 'Staff learn to spot card fraud.']),
'vials': ('glass-vials', 'Glass vials', 'Every vial, checked.', 'Clean, whole and counted, at line speed.', 'vial', 'reg', 'Robotics and automation',
 [('Defect inspection', 'Find cracks and particles, and prove it.', '/regulatory/#inspection'), ('Gentle handling', 'Robots that don’t chip glass.', '/automation/#robotics'), ('Less scrap', 'Trace each defect to its cause.', '/demos/#surface')], ['vision', 'cobot', 'pallet'],
 ['We collect your real defects and set the limits.', 'We test cameras on your glass before you buy.', 'Rejects are logged by batch and by cause.', 'Inspectors compare their eyes with the machine.']),
'pharma': ('pharma', 'Pharma', 'Fill it sterile. Prove it.', 'From the filling line to the FDA inspection.', 'pharma', 'reg', 'Drug product filler automation',
 [('Robotic filling', 'Fewer hands near open vials.', '/automation/#fillers'), ('Validation and FDA', 'Letters, new lines and transfers.', '/regulatory/'), ('Faster investigations', 'Every fact linked to its source.', '/decisions/#investigations')], ['micro', 'sa25', 'vision'],
 ['We compare your line with today’s sterile rules.', 'We write what the machine must do, then compare makers.', 'We plan factory tests, site tests and media fills.', 'Your team runs it, with every record in place.']),
'clinic': ('dental-clinics', 'Dental and clinics', 'Crowns in-house. Less paperwork.', 'Printers, orders and records set up for you.', 'clinic', 'small', 'Crowns or copings',
 [('Crowns and copings', 'Design, order and print. Try it now.', '/dental/'), ('Safe AI', 'Less typing, with records kept private.', '/security/#ai-safety'), ('Patient data security', 'Lock down records, email and Wi-Fi.', '/security/#assessment')], ['midas', 'form4b', 'asiga'],
 ['We count your crowns, lab bills and remakes.', 'We match a printer and cleared resin to your cases.', 'Scanner, design, printer and orders work as one.', 'We print test crowns with your team until they fit.']),
'turbine': ('power-plants', 'Power plants', 'Keep the turbine turning.', 'Fewer surprise trips and shorter outages.', 'turbine', 'heavy', 'Energy',
 [('Failure warnings', 'Heat, vibration and run hours in one view.', '/automation/#maintenance'), ('Live monitoring', 'See drift before it trips the unit.', '/decisions/#monitoring'), ('Control security', 'Protect the systems that run the plant.', '/security/#plant-security')], ['sensors', 'drone', 'battery'],
 ['We rank equipment by what an outage costs.', 'We add sensors only where they’ll change a decision.', 'Warnings go to the control room and the work orders.', 'We review every alert with your team for 90 days.']),
'lines': ('power-lines', 'Power lines', 'Find the weak spot first.', 'Inspect more line with fewer climbs.', 'lines', 'heavy', 'Energy',
 [('Faults heard early', 'Damage leaves a signal. We look for it.', '/demos/#line'), ('Inspection plans', 'Worst lines first, not the next on the list.', '/automation/#maintenance'), ('Land and routes', 'Scan an area before you survey it.', '/decisions/#area-scan')], ['drone', 'dock', 'sensors'],
 ['We map your lines, past faults and access.', 'We pick the drone and the licensed pilots.', 'Photos turn into ranked work orders.', 'Crews see the picture before they climb.']),
'storage': ('energy-storage', 'Energy storage', 'Buy low. Use it at the peak.', 'Batteries sized from your own bills.', 'storage', 'heavy', 'Energy',
 [('Peak plan', 'Cut the one hour that sets your bill.', '/demos/#power'), ('Use forecasts', 'Know tomorrow’s load today.', '/demos/#energy'), ('Control security', 'Keep outsiders off the battery controls.', '/security/#plant-security')], ['battery', 'sensors', 'watch'],
 ['We read a year of your interval data.', 'We size the battery and compare bids.', 'It follows your tariff and your building controls.', 'You see the saving on each bill.']),
'ev': ('ev-charging', 'EV charging', 'Chargers where drivers stop.', 'The right site, the right speed, the right power.', 'ev', 'mid', 'Energy',
 [('Site search', 'Traffic, power and parking on one map.', '/map/?q=EV+charging+with+heavy+traffic'), ('Peak control', 'Stop chargers from doubling your bill.', '/demos/#power'), ('Payment security', 'Protect chargers, apps and cards.', '/security/#assessment')], ['fast', 'level2', 'battery'],
 ['We check traffic, parking and spare power.', 'We compare chargers, permits and utility rebates.', 'Payments, power limits and support run together.', 'We track uptime and use, then adjust prices.']),
'chips': ('chip-factories', 'GPU and TPU factories', 'More good chips per wafer.', 'Find the step that costs you yield.', 'chips', 'reg', 'Robotics and automation',
 [('Tiny defects', 'Find small spots in noisy images.', '/demos/#spots'), ('The bad step', 'Join tool, lot and test data.', '/demos/#factory'), ('Lights-out shifts', 'Move wafers and parts with nobody there.', '/automation/#lights-out')], ['aoi', 'cobot', 'amr'],
 ['We start with your worst lots and their history.', 'We test on your images before you buy.', 'Results feed the system that tracks each lot.', 'Engineers get causes, not just counts.']),
'data': ('data-centers', 'Data centers', 'Power it. Cool it. Protect it.', 'From the first site list to daily running.', 'data', 'heavy', 'Data center build',
 [('Site screening', 'Substations, land and noise.', '/decisions/#data-centers'), ('Peak and cooling', 'Cool the load, not the whole room.', '/demos/#power'), ('Access security', 'Know who can reach what.', '/security/#cloud')], ['battery', 'sensors', 'watch'],
 ['We screen sites, or study the building you have.', 'We compare power, cooling and backup options.', 'Alarms from every system land in one place.', 'We test failures before your customers find them.']),
'shops': ('shops', 'Shops', 'Stock what sells.', 'Right price, right shelf, fewer losses.', 'shops', 'small', 'Plan for my business',
 [('What to order', 'Order for profit, not for the average.', '/demos/#order'), ('Account theft', 'Spot stolen logins in normal traffic.', '/demos/#security'), ('Pick a location', 'People, parking and rivals nearby.', '/decisions/#site-report')], ['labels', 'pos', 'cctv'],
 ['We look at sales, waste and empty shelves.', 'We check local price-label rules before you buy.', 'Shelf, till and website show one price.', 'Staff try it in one aisle first.']),
'materials': ('steel-cement-glass', 'Steel, cement and glass', 'More output. Less waste.', 'Hot, heavy work with fewer surprises.', 'materials', 'heavy', 'Robotics and automation',
 [('Best run order', 'Fewer changeovers in every shift.', '/demos/#schedule'), ('Surface flaws', 'Catch them before they ship.', '/demos/#surface'), ('Safer floor', 'Training on your own hazards.', '/training/#floor')], ['weld', 'vision', 'sensors'],
 ['We time the line and count the scrap.', 'We pick the station where a robot pays first.', 'Guards, stops and controls are planned together.', 'Operators run it with us until it’s routine.']),
'build': ('construction', 'Construction', 'Fix it on screen, not on site.', 'Fewer clashes, late crews and fake invoices.', 'build', 'mid', 'Planning and optimization',
 [('Clash checks', 'Find the pipe that hits the duct.', '/demos/#files'), ('Crew plans', 'A new plan when things change.', '/decisions/#planning'), ('Invoice checks', 'Stop the payment before it leaves.', '/demos/#invoice')], ['station', 'drone', 'cctv'],
 ['We review your model, schedule and last job.', 'We choose tools your crews will really use.', 'Layout, photos and plans share one model.', 'The first floor is done side by side.']),
'homes': ('homes', 'Homes', 'Build where people want to live.', 'For builders, owners and managers of apartments.', 'homes', 'mid', 'Buzi site intelligence',
 [('Is it worth buying?', 'One parcel, one verdict.', '/decisions/#site-report'), ('Lower energy bills', 'Predict next week and plan around it.', '/demos/#energy'), ('Town updates', 'Hear about sales and rezoning first.', '/map/#watch')], ['level2', 'cctv', 'drone'],
 ['We score the site or study the building.', 'We list upgrades by payback.', 'Chargers, doors and cameras run on one network.', 'Your team gets one page of how-to.']),
'farm': ('farms', 'Farms', 'Grow more. Waste less.', 'Robots, drones, water and records for farms of every size.', 'farm', 'farm', 'Farm technology',
 [('Water plans', 'Know the day and the amount. Try it now.', '/agriculture/#t-water'), ('Spray drones', 'Treat the weeds, not the whole field.', '/agriculture/#spray-drones'), ('Dairy and livestock', 'Spot a sick cow a day sooner.', '/agriculture/#dairy')], ['agdrone', 'autokit', 'milk', 'steer', 'probe', 'collar'],
 ['We walk the fields and barns and list the hours that hurt most.', 'We match machines to your acres, animals, dealer and signal.', 'Tractor, drone, water and herd data go to one screen on your phone.', 'We run the first jobs with you, in season.']),
'food': ('food-plants', 'Food plants', 'Clean, packed and traceable.', 'Sorting, filling, packing and records that keep up.', 'foodline', 'mid', 'Food tracking',
 [('Trace every box', 'Know where a bad lot went, fast. Try it now.', '/agriculture/#t-trace'), ('Less giveaway', 'Fill to target, not over it.', '/cases/#food-line'), ('Packing robots', 'Stack and sort without sore backs.', '/automation/#robotics')], ['vision', 'pallet', 'cobot'],
 ['We time the line and weigh the waste.', 'We pick machines that wash down and pass your food safety plan.', 'Lot codes, weights and labels go into one record.', 'Your team runs a recall drill against the clock.']),
'cars': ('car-plants', 'Car plants', 'More cars. Fewer defects.', 'Robots, inspection and data that agree.', 'cars', 'heavy', 'Robotics and automation',
 [('Find the bad station', 'See which step causes bad parts.', '/demos/#factory'), ('Robot cells', 'Weld, load and inspect.', '/automation/#robotics'), ('Control code', 'Shorter cycles, cleaner restarts.', '/automation/#code')], ['weld', 'vision', 'amr'],
 ['We find the station that limits the whole line.', 'We build the case, then compare integrators.', 'It’s tested off the line, then moved in on a weekend.', 'Your technicians learn to recover it themselves.'])}
ORDER = list(F)
# facts from the founder's own engineering work, before and outside Veches. No employer names.
PROOF = [('10+ years', 'in factories where every step is checked'), ('20+', 'products moved to a new line or site'), ('2 companies', 'where he led setup and testing of inspection machines'), ('4 systems', 'joined into one live dashboard: batch, lab, business and process data')]
def proof(tag='h2'):
    return (f'<section class="sec about proof down" id="work"><{tag}>What we’ve done.</{tag}><p class="sub">This is our founder’s own engineering work in drug and device plants, not a list of Veches clients.</p><div class="quad">' + ''.join(f'<article><b>{a}</b><p>{b}</p></article>' for a, b in PROOF) + '</div></section>')
def machines(ids, title='Machines we’d put to work.'):
    return (f'<section class="sec mach" id="machines"><h2>{title}</h2><p class="sub">We compare makers, help you buy, and make it work in your business.</p><div class="three">' + ''.join(
      f'<article>{img(M[i][5])}<h3>{M[i][0]}</h3><p>{M[i][1]}</p><b>{M[i][2]}</b><small>Price: <a href="{M[i][4]}">{M[i][3]}</a></small></article>' for i in ids) +
      '</div><p class="fine">Prices are published market prices for the machine, before tax and shipping. Photos show the type of work, not always the exact model. Veches isn’t affiliated with these makers.</p></section>')
def prices(g, need):
    a, b, c = PRICE[g]
    card = lambda t, p, s, u='': f'<article><h3>{t}</h3><b>{p}</b>{u}<p>{s}</p></article>'
    return (f'<section class="sec about cost3" id="price"><h2>What it costs.</h2><p class="sub">Typical ranges for our work. You get one fixed price before we start.</p><div class="three">' + card('First check', a, 'One visit, your numbers, a ranked plan.') + card('First project', b, 'One problem solved and handed over. Machines are extra.') + card('Ongoing help', c, 'Support, tuning and training.', '<small>a month</small>') +
      f'</div><p class="go"><a class="btn" href="#contact" data-need="{need}">Ask for my price</a></p><p class="fine">Based on published US consultant rates of <a href="{RATE}">$125 to $300 an hour</a>.</p></section>')
def payback(ids):
    m = next((M[i] for i in ids if M[i][6]), None)
    return (f'<section class="sec pay" id="payback"><h2>Will it pay for itself?</h2><p class="sub">Put in your own numbers.</p><div class="desk"><div class="four"><label>Machine and setup, $<input id="pb-c" type="number" min="0" step="any" inputmode="decimal" value="{m[6]}"></label><label>Hours saved a week<input id="pb-h" type="number" min="0" step="any" inputmode="decimal" value="{20 if m[6] < 30000 else 60 if m[6] < 200000 else 160}"></label><label>Cost of an hour, $<input id="pb-w" type="number" min="0" step="any" inputmode="decimal" value="35"></label><label>Yearly upkeep, $<input id="pb-u" type="number" min="0" step="any" inputmode="decimal" value="{round(m[6] * .1, -2):.0f}"></label></div><div aria-live="polite"><p class="dres" id="pb-o"></p><p id="pb-s"></p></div></div></section>')
def page_html(k, links):
    slug, name, h, line, ph, g, need, do, mc, how = F[k]
    i = ORDER.index(k); nx = F[ORDER[(i + 1) % len(ORDER)]]
    near = lambda L: ', '.join(f'<a href="/industries/{F[x][0]}/">{F[x][1]}</a>' for x in dict.fromkeys(L))
    inn, out = [a for a, b, *_ in links if b == k], [b for a, b, *_ in links if a == k]
    flow = ''.join(f'<span>{t} {near(L)}</span>' for t, L in (('Before you:', inn), ('After you:', out)) if L)
    steps = ''.join(f'<li><b>{t}</b><p>{x}</p></li>' for t, x in zip(('Look', 'Choose', 'Connect', 'Train'), how))
    return (f'<section class="hero2">{img(ph, lazy=False)}<div><h1>{h}</h1><p>{line}</p><div class="go"><a class="btn" href="#contact" data-need="{need}">Send us a message</a><a class="btn wht" href="#price">See prices</a></div></div></section>'
      f'<section class="sec what"><h2>What we do for {"you" if k == "cars" else name if k in ("ev", "chips") else name[0].lower() + name[1:]}.</h2><div class="three">' + ''.join(f'<a href="{u}"><h3>{t}</h3><p>{d}</p><span class="more">See how</span></a>' for t, d, u in do) + '</div></section>'
      + machines(mc) + f'<section class="sec how4"><h2>How it goes into your business.</h2><ol>{steps}</ol></section>' + prices(g, need) + payback(mc) + proof().replace(' down', '') +
      f'<section class="sec flowto">{f"<p>{flow}</p>" if flow else ""}<a class="btn out" href="/industries/{nx[0]}/">Next: {nx[1]}</a><a class="more" href="/#economy">Back to the map</a></section>')
def grid():
    return ('<section class="sec inds down" id="all"><h2>Every industry, up close.</h2><p class="sub">Photos, machines, steps and prices for each one.</p><div>' + ''.join(f'<a href="/industries/{F[k][0]}/">{img(F[k][4], alt="")}<b>{F[k][1]}</b></a>' for k in ORDER) + '</div></section>')
def credits():
    return ('<section class="sec cred"><h1>Photo credits.</h1><p class="sub">Photos are from <a href="https://unsplash.com/license">Unsplash</a>. They show each industry, not our clients or staff.</p><ul>' + ''.join(f'<li>{v[3]}. ' + (f'<a href="https://unsplash.com/photos/{v[1]}">{v[2]}</a>' if v[1] else v[2]) + '</li>' for v in P.values()) + '</ul></section>')
