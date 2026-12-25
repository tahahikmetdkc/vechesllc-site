"""The /agriculture/ page: eight services, three planning tools, every kind of farm and a year of work. Sample numbers live in farm.js."""
from photos import img
from dental import pick, rng
import field as FD
Q = 'Quoted after a 20-minute call'
# id, tab, title, one line, what you get, price, price note, contact choice
JOBS = [
 ('field-robots', 'Field robots', 'More acres. Fewer hands.', 'Autosteer, self-driving kits and weeding robots, matched to the machines you own.', ['The job where a robot pays first', 'Kits that fit your tractors', 'Safety plan and first runs with you'], Q, '', 'Farm technology'),
 ('spray-drones', 'Spray drones', 'Spray the weeds, not the field.', 'Weed maps, spray plans and a drone set up to do both.', ['A map of what to treat', 'Buy or hire, compared', 'Help with the pilot and spray paperwork'], Q, '', 'Farm technology'),
 ('watering', 'Watering', 'Water when the soil asks.', 'Sensors, forecasts and pump controls that tell you the day and the amount.', ['Sensors in the right spots', 'One message: water, wait or skip', 'Pumps started from your phone'], Q, '', 'Farm technology'),
 ('dairy', 'Livestock', 'Every animal, watched.', 'Sensors, milking robots and barn controls that show who needs you today.', ['A short list every morning', 'Robot or parlor, compared honestly', 'Air, feed and water alarms'], Q, '', 'Farm technology'),
 ('greenhouse', 'Greenhouses', 'The right climate, all night.', 'Heat, vents, light, water and feed run as one system.', ['Steady climate, less fuel', 'Alarms before the crop suffers', 'Lights timed to cheap power'], Q, '', 'Farm technology'),
 ('grain', 'Grain', 'Keep the crop you grew.', 'Heat and moisture sensors that catch spoilage early and run the fans only when it helps.', ['Hot spots found early', 'Fans that follow the weather', 'A record buyers can trust'], Q, '', 'Farm technology'),
 ('food-tracking', 'Food tracking', 'Trace a box in minutes.', 'Lot codes and records from the field to the truck, ready for buyers and the FDA.', ['One lot code from row to pallet', 'Records you can send in a day', 'A recall drill against the clock'], Q, '', 'Food tracking'),
 ('farm-plan', 'Farm planning', 'Know what each field earns.', 'Costs, yields, crews and machines in one plan you can change in a minute.', ['Profit by field and by crop', 'Crew and machine plan for the week', 'Grants and cost-share programs to apply for'], Q, '', 'Farm technology')]
ENG = {
'field-robots': ['RTK guidance and ISOBUS checks', 'Obstacle, slope and field-edge risk review', 'Hours, overlap and fuel, before and after'],
'spray-drones': ['Weed detection from drone images', 'Droplet size, height, swath and drift limits', 'FAA Part 107 and Part 137 checklist'],
'watering': ['Soil water balance with crop stage', 'Pump, valve and flow control by PLC', 'Uniformity and leak checks'],
'dairy': ['Activity, rumination and milk data joined', 'Alert rates tested against vet records', 'Robot cash flow with repairs included'],
'greenhouse': ['Vapor pressure and dew point control', 'Boiler, vent, screen and CO₂ sequences', 'Feed mix by EC and pH'],
'grain': ['Temperature cables and moisture sensors', 'Fan control by equilibrium moisture', 'Dust, entry and fire safety review'],
'food-tracking': ['FSMA 204 key data at each handover', 'GS1 labels and scanner setup', 'Records exported within 24 hours'],
'farm-plan': ['Yield maps joined with cost records', 'Crew and machine scheduling solver', 'Price and weather what-if runs']}
PIC = {'field-robots': 'plow', 'spray-drones': 'agspray', 'watering': 'water', 'dairy': 'barn', 'greenhouse': 'greens', 'grain': 'grain', 'food-tracking': 'sorter', 'farm-plan': 'combine'}
COST = {'field-robots': '$6,000 to $25,000', 'spray-drones': '$3,000 to $12,000', 'watering': '$4,000 to $18,000', 'dairy': '$8,000 to $30,000', 'greenhouse': '$6,000 to $28,000', 'grain': '$4,000 to $15,000', 'food-tracking': '$8,000 to $35,000', 'farm-plan': '$3,000 to $12,000'}
OPEN = {'spray-drones': ('#t-weeds', 'Try the weed map'), 'watering': ('#t-water', 'Try the water plan'), 'food-tracking': ('#t-trace', 'Try a recall'), 'field-robots': ('#machines', 'See machines'), 'dairy': ('#machines', 'See machines'), 'greenhouse': ('#payback', 'Check the payback'), 'grain': ('#payback', 'Check the payback'), 'farm-plan': ('/demos/#schedule', 'Try a schedule')}
KINDS = [('rows', 'Field crops', 'Corn, soybeans, wheat and hay.', 'Start with autosteer and weed maps.', 'field-robots'), ('veg', 'Vegetables', 'Many crops, many hands, tight dates.', 'Start with crews and tracking.', 'food-tracking'), ('orchard', 'Orchards and vineyards', 'Long rows and short harvests.', 'Start with water and harvest plans.', 'watering'),
 ('feed', 'Dairy', 'Milk twice a day, every day.', 'Start with cow sensors, then compare robots.', 'dairy'), ('cattle', 'Cattle and poultry', 'Health, air, feed and water.', 'Start with alarms that reach your phone.', 'dairy'), ('tomato', 'Greenhouses', 'Heat, light and labor all year.', 'Start with one control system.', 'greenhouse')]
YEAR = [('Winter', 'Plan fields, compare machines and apply for grants.'), ('Spring', 'Fit guidance and sensors, then train the crew.'), ('Summer', 'Water, scout and spray from live maps.'), ('Fall', 'Harvest, store and see what each field earned.')]
STATS = [('$498 billion', 'forecast cost of running US farms in 2026, up 5.6% in a year', 'American Farm Bureau, from USDA’s December forecast.', 'https://www.fb.org/intel/markets/net-farm-income-to-come-in-below-expectations'),
 ('16.4 million acres', 'of US cropland treated by spray drones in 2025', 'American Spray Drone Coalition, reported by Farmonaut.', 'https://farmonaut.com/?p=133328'),
 ('13% more', 'net return on US dairies that milk with robots, on average', 'USDA, January 2026, reported by The Bullvine. Repairs can climb after year five.', 'https://www.thebullvine.com/tag/robotic-milking-costs'),
 ('July 20, 2028', 'the first day FDA can enforce its new food tracking records', 'FDA. It covers foods on its tracking list, such as leafy greens.', 'https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods')]
def top():
    return f'<section class="hero2">{img("agdrone", lazy=False)}<div><h1>Grow more. Waste less.</h1><p>Robots, drones, water and records for farms of every size.</p><div class="go"><a class="btn" href="#tools">Try the planners</a><a class="btn wht" href="#price">See prices</a></div></div></section>'
def rest():
    say = lambda i: f'<div aria-live="polite"><p class="dres" id="{i}-big"></p><p id="{i}-say"></p></div>'
    tool = lambda i, t, q, body: f'<div class="panel" role="tabpanel" id="t-{i}" aria-labelledby="t-t-{i}"><div class="desk"><h3>{t}</h3><p>{q}</p>{body}</div></div>'
    return ('<section class="sec order agri" id="tools"><h2>Plan it before you buy it.</h2><p class="sub">Three working tools. Put in your own farm.</p><div class="seg" role="tablist" aria-label="Farm tools" hidden><button role="tab" id="t-t-water" aria-controls="t-water">Water</button><button role="tab" id="t-t-weeds" aria-controls="t-weeds">Weeds</button><button role="tab" id="t-t-trace" aria-controls="t-trace">Recall</button></div>'
      + tool('water', 'When should I water?', 'It follows the water in your soil for the next two weeks.',
        pick('Crop', [('corn', 'Corn'), ('soy', 'Soybeans'), ('hay', 'Alfalfa'), ('veg', 'Vegetables'), ('tree', 'Orchard')], 'corn') + pick('Soil', [('sand', 'Sand'), ('loam', 'Loam'), ('clay', 'Clay')], 'loam')
        + '<svg class="tank" id="w-svg" viewBox="0 0 900 270" role="img" aria-label="Water in the soil for the next 14 days"></svg>'
        + '<div class="knobs"><div>' + rng('soil', 'Water in the soil now', 10, 100, 80) + rng('rain', 'Rain this week', 0, 30, 4) + rng('heat', 'Weather', 1, 3, 2) + rng('acre', 'Field size', 5, 300, 120) + '</div>' + say('w') + '</div>')
      + tool('weeds', 'Spray the weeds, not the field', 'Dark green is weeds. Light green is a safety edge. Grey gets no spray.',
        '<svg class="weeds" id="g-svg" viewBox="0 0 900 340" role="img" aria-label="A field from above. Weeds are marked."></svg>'
        + '<div class="knobs"><div>' + rng('weed', 'Field with weeds', 2, 70, 14) + rng('gacre', 'Acres you spray', 20, 3000, 600) + rng('gcost', 'Product cost an acre', 5, 120, 35) + rng('pass', 'Sprays a year', 1, 6, 2) + '</div>' + say('g') + '</div>')
      + tool('trace', 'One bad lot. How much comes back?', 'Someone gets sick. Which boxes do you pull?',
        pick('Records', [('none', 'Paper, no lot codes'), ('day', 'One code a day'), ('lot', 'A code for each lot')], 'lot')
        + '<svg class="weeds" id="r-svg" viewBox="0 0 900 260" role="img" aria-label="Boxes to recall in orange and boxes that can stay on sale in green"></svg>'
        + '<div class="knobs"><div>' + rng('box', 'Boxes shipped a day', 100, 6000, 1200) + rng('lotn', 'Boxes in a lot', 20, 1000, 200) + rng('late', 'Days until you hear', 1, 21, 9) + rng('val', 'Value of a box', 5, 80, 22) + '</div>' + say('r') + '</div>')
      + '<p class="fine">Planning estimates, not agronomy, legal or food safety advice. Check your own soil, the product label and local rules. In the US, spraying from a drone needs an <a href="https://grabarobot.com/blog/dji-agras-t50-price-guide-2026/">FAA pilot certificate and a spraying approval</a>.</p></section>'
      '<section class="sec mach kinds" id="kinds"><h2>Every kind of farm.</h2><p class="sub">Each one starts in a different place.</p><div class="three">' + ''.join(f'<article>{img(p)}<h3>{t}</h3><p>{d}</p><b>{s}</b><small><a href="#{u}">See how</a></small></article>' for p, t, d, s, u in KINDS) + '</div></section>'
      '<section class="sec how4" id="year"><h2>A year with us.</h2><ol>' + ''.join(f'<li><b>{t}</b><p>{x}</p></li>' for t, x in YEAR) + '</ol></section>'
      + FD.machines(['agdrone', 'autokit', 'milk', 'steer', 'probe', 'collar'], 'Machines that fit your farm.') + FD.prices('farm', 'Farm technology') + FD.payback(['agdrone'])
      + '<section class="sec g stats" id="why"><h2>Why farms are changing now.</h2><p class="sub">Costs are up. The tools are ready.</p><div>' + ''.join(f'<article class="rise"><b>{n}</b><p>{t}</p><a href="{u}">{s}</a></article>' for n, t, s, u in STATS) + '</div></section>'
      '<section class="sec flowto"><p><span>Where it goes next: <a href="/industries/food-plants/">Food plants</a>, <a href="/industries/logistics/">Logistics</a>, <a href="/industries/shops/">Shops</a></span></p><a class="btn out" href="/industries/farms/">How it goes into your farm</a><a class="more" href="/#economy">Back to the map</a></section>')
