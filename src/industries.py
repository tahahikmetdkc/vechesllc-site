"""Business types on /industries/. One short line per business for each kind of help."""
# key: label, where it leads, contact topic
HELP = {
 'site': ('Where to open', '/decisions/#site-report'), 'rules': ('Permits and rules', '/regulatory/#gap-review'),
 'pay': ('Payments and sales', ''), 'it': ('Servers and network', '/security/#vmware'),
 'cyber': ('Cybersecurity', '/security/#assessment'), 'ai': ('AI at work', '/decisions/#ai'),
 'auto': ('Automation', '/automation/'), 'ops': ('Cost and operations', ''),
 'mkt': ('Marketing intelligence', ''), 'train': ('Staff training', '/training/')}
FIRST = {'open': ['site', 'rules', 'pay'], 'run': ['cyber', 'ops', 'ai']}   # picked for you at each stage
# id: name, picture, free tools (label, link), lines in HELP order
MAP = lambda q: '/map/?q=' + q.replace(' ', '+')
# Order: by growth, from the sector scores in cases.py (Fed, Eurostat, BLS and consulting forecasts).
BIZ = {
'car-manufacturing': ('Car manufacturing', 'car', [('Find the bad station', '/demos/#factory'), ('See scratches found', '/demos/#surface')],
 ['Suppliers, rail, power and labor', 'Safety and environmental checklist', 'Supplier orders and payments', 'Plant servers with no single weak point', 'Keep robots and controls safe', 'Predict failures before they stop you', 'Robot cells, welding and inspection', 'Cycle time, scrap and energy', 'Model demand and part prices', 'Robot safety and new skills']),
'robotics': ('Robotics and factories', 'robot', [('Find the bad station', '/demos/#factory'), ('Plan your line', '/demos/#schedule')],
 ['Land, power, labor and highways', 'Machine safety and permit checklist', 'Orders, suppliers and invoices', 'Plant network kept apart from the office', 'Keep robots and controls safe', 'Predict failures before they stop you', 'Robot cells, control code and inspection', 'Cycle time, scrap and downtime', 'Which products and buyers are growing', 'Working safely near robots']),
'data-center': ('Data center', 'data', [('Find a site', MAP('A data center near a substation')), ('Cut your power peak', '/demos/#power')],
 ['Power, land, fiber and flood risk', 'Zoning, noise and air permits', 'Usage metering and billing', 'Server and network design review', 'Security design for tenants', 'Predict load and cooling needs', 'Cooling, power and alarms', 'Energy cost and uptime', 'Where demand is moving', 'Electrical safety and access rules']),
'clinic': ('Clinic and dental', 'clinic', [('Rank what needs attention', '/demos/#risk'), ('Find a location', MAP('apartments with many residents'))],
 ['Patients, parking and rivals', 'License, privacy and safety checklist', 'Booking, billing and card payments', 'Backed-up records and secure Wi-Fi', 'Protect patient records', 'Less paperwork, safely', 'Reminders, forms and lab work', 'No-shows, supplies and schedules', 'What patients search for nearby', 'Privacy, scams and safe AI use']),
'energy': ('Energy and utilities', 'energy', [('Cut your power peak', '/demos/#power'), ('Hear a power line start to fail', '/demos/#line')],
 ['Substations, open land and flood risk', 'Zoning, noise and permit checklist', 'Metering, billing and supplier payments', 'Reliable links to every remote site', 'Lock down control systems and remote access', 'Forecast load and spot faults early', 'Alarms, controls and inspections', 'Peak charges, losses and downtime', 'Where demand for power is growing', 'Electrical safety and incident drills']),
'glass': ('Glass and glazing', 'glass', [('See scratches found', '/demos/#surface'), ('Find a shop site', MAP('warehouse near a highway'))],
 ['Shop space near active projects', 'Safety glass and energy code checklist', 'Quotes, deposits and invoices', 'Designs shared with shop and field', 'Protect drawings and payments', 'Quote from drawings in minutes', 'Cutting, tempering and inspection', 'Waste, breakage and lead time', 'New buildings that need glass', 'Cutting, lifting and handling']),
'pharma': ('Pharma manufacturing', 'pharma', [('See particles found', '/demos/#spots'), ('Plan your filling line', '/demos/#schedule')],
 ['Power, water, land and talent', 'GMP gap review and validation plan', 'Batch cost and supplier payments', 'Validated servers and backups', 'Protect batch data and controls', 'Review batches and deviations faster', 'USP, DSP and DP, DeltaV or Siemens', 'Changeovers, yield and downtime', 'Pipeline and capacity trends', 'GMP, data integrity and AI use']),
'construction': ('Construction', 'build', [('Check a model for clashes', '/demos/#files'), ('Catch a fake invoice', '/demos/#invoice')],
 ['Land, access and flood checks', 'Permit and inspection tracker', 'Progress billing and change orders', 'Plans and files on every site', 'Stop fake invoice and wire fraud', 'Read plans and compare bids', 'Clash checks and daily reports', 'Schedule, crews and equipment', 'Which projects to bid on', 'Site safety and invoice scams']),
'warehouse': ('Warehouse and logistics', 'ware', [('Find a site', MAP('warehouse near a highway')), ('Plan delivery routes', '/demos/#routes')],
 ['Highways, land price and labor', 'Fire, racking and dock checklist', 'Orders, freight and invoices', 'Scanners and Wi-Fi that reach every aisle', 'Stop shipment and invoice fraud', 'Forecast volume and staffing', 'Robots, sorting and labels', 'Pick rates, space and fuel', 'Lanes and customers worth chasing', 'Forklift safety and scams']),
'oil-gas': ('Oil and gas', 'oil', [('Hold a safe pressure', '/demos/#pressure'), ('Choose the right pipe', '/demos/#pipe')],
 ['Land, roads and pipeline access', 'Safety, spill and permit checklist', 'Tickets, haulers and invoices', 'Reliable links to every remote site', 'Protect controls and remote access', 'Predict pump and drive failures', 'Alarms, controls and inspections', 'Rig supply, routes and downtime', 'Where demand and prices are moving', 'Site safety and new skills']),
'retail': ('Retail', 'retail', [('Find a location', MAP('retail near Worcester')), ('Decide what to order', '/demos/#order')],
 ['People, parking and rivals nearby', 'Lease, sign and occupancy checklist', 'Store and online sales together', 'Registers and stock in one place', 'Stop card fraud and account theft', 'Forecast what sells next week', 'Reorders and price updates', 'Stock, returns and staffing', 'Who buys, what and why', 'Theft, fraud and customer data']),
'gas-station': ('Gas station', 'gas', [('Find busy roads', MAP('EV charging with heavy traffic')), ('Decide what to order', '/demos/#order')],
 ['Traffic, rivals and land price', 'Fuel, tank and food permit checklist', 'Pump and store payments on one system', 'One network for pumps, store and cameras', 'Card skimming and pump tampering', 'Forecast fuel and store demand', 'Tank levels, orders and price signs', 'Shrink, shifts and fuel margin', 'What drivers nearby want and pay', 'Spill, fire and card fraud drills']),
'restaurant': ('Restaurant', 'food', [('Find a location', MAP('restaurant near shops')), ('Cut food waste', '/demos/#order')],
 ['Foot traffic, rent and rivals', 'Food, fire and liquor permit checklist', 'Tables, online orders and tips together', 'Wi-Fi that keeps guests off your systems', 'Protect card data and staff logins', 'Predict busy hours and prep', 'Orders straight to the kitchen', 'Food cost, waste and staffing', 'Reviews, menu prices and rivals', 'Food safety and scam calls']),
'security-company': ('Security company', 'guard', [('Spot stolen accounts', '/demos/#security'), ('Check your own risks', '/security/#self-check')],
 ['Where demand for guards is rising', 'License and insurance checklist', 'Contracts, shifts and billing', 'Camera storage and remote access', 'Lock down cameras and door systems', 'Sort alarms, flag what matters', 'Patrol reports and alerts', 'Shifts, overtime and response time', 'Who is hiring security now', 'Incident response and AI video rules']),
'food-manufacturing': ('Food manufacturing', 'plantfood', [('See defects found', '/demos/#spots'), ('Find a plant site', MAP('warehouse near a highway'))],
 ['Land, power, water and highways', 'Food safety plan and records', 'Wholesale orders and invoices', 'Plant network kept apart from the office', 'Keep recipes and controls safe', 'Forecast demand and shelf life', 'Filling, packing and inspection', 'Yield, downtime and energy', 'Retailer demand and price trends', 'Hygiene, allergens and machine safety'])}
