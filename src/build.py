#!/usr/bin/env python3
"""Writes every page of vechesllc.com. Edit the words here, then run: python3 src/build.py"""
import html, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from industries import HELP, FIRST, BIZ
import cases as K, skills as S, economy as E, dental as D, field as FD, farm as A
from photos import img
ROOT = pathlib.Path(__file__).resolve().parent.parent
e = html.escape
CALL = 'Quoted after a 20-minute call'
# Menu order: forecast growth in consulting demand, 2026 (AI 15%, security 12%, energy 10%, rules 8%, operations 7%)
TABS = [('decisions', 'AI and data'), ('security', 'Security'), ('regulatory', 'Regulatory'), ('automation', 'Robotics'), ('agriculture', 'Agriculture'), ('training', 'Training')]
MENU = ['decisions', 'security', ('Energy', '/industries/power-plants/'), 'regulatory', 'automation', ('Logistics', '/industries/logistics/'), 'agriculture', 'training']
AREAS = TABS

# id, tab, title, one line, what you get, price, price note, contact choice, extra link
JOBS = {
'regulatory': [
 ('fda-letter', 'FDA letters', 'Got an FDA letter? Fix it once.', 'Warning letter and 483 repair for sterile drug makers, from the first reply to the last fix.', ['A reply built on evidence', 'Root causes, not patches', 'Fixes proven and on file'], CALL, '', 'FDA letter repair'),
 ('gap-review', 'Gap review', 'Know where you stand.', 'We compare your plant, systems and records with the rules, before an inspector does.', ['Gaps ranked by risk', 'A fix and an owner for each', 'An evidence list for your files'], CALL, '', 'Regulatory gap review'),
 ('equipment', 'New plants', 'Open on time. On record.', 'Equipment and line qualification for new and growing plants.', ['IQ, OQ and PQ protocols', 'Testing on your floor', 'Signed-off reports'], CALL, '', 'Validation and qualification'),
 ('transfer', 'Tech transfer', 'Move a product. Keep the know-how.', 'Technology transfer and process qualification for a new site or a new line.', ['Line-by-line gap list', 'Engineering runs with a purpose', 'Process qualification and handover'], CALL, '', 'Technology transfer'),
 ('aseptic', 'Sterile filling', 'Keep it sterile. Prove it.', 'Media fills, decontamination cycles and contamination control for filling lines.', ['Worst-case media fill plan', 'Decontamination cycle development', 'Contamination control strategy'], CALL, '', 'Validation and qualification'),
 ('software', 'Software', 'Software you can prove.', 'Computer system validation for the software and controls that run your line.', ['Requirements and risk assessment', 'Test scripts and results', 'Full traceability'], CALL, '', 'Validation and qualification'),
 ('packaging', 'Packaging', 'Packs that hold up.', 'Filling, sealing and labeling, tested across their operating range.', ['Validation protocol', 'Recorded test runs', 'Final report'], CALL, '', 'Validation and qualification'),
 ('inspection', 'Inspection', 'See every defect.', 'Setup and qualification support for semi-automated visual inspection (SAVI).', ['Defect sets', 'Operator comparison', 'Qualification support'], CALL, '', 'Validation and qualification'),
 ('smoke', 'Smoke studies', 'See how air really moves.', 'Planned and filmed airflow studies for filling lines, turbines and buildings.', ['Study plan', 'Filmed airflow', 'Written findings'], CALL, '', 'Smoke study')],
'decisions': [
 ('investigations', 'Investigations', 'From weeks of digging to one clear file.', 'AI pulls the batch, lab and equipment records together. Your people make the call. Start with a 30-day pilot.', ['Every fact linked to its source', 'A timeline ready to review', 'Time saved, measured on your own cases'], CALL, '', 'Deviation investigations'),
 ('monitoring', 'Live monitoring', 'See drift before it costs a batch.', 'Dashboards that watch your process and warn you early.', ['Plant, lab and batch data together', 'Limits set from proven ranges', 'Alerts people act on'], CALL, '', 'Process monitoring'),
 ('agents', 'AI agents', 'Give AI a job. Check its work.', 'AI that finishes a whole task inside your process, with a person on the final step.', ['One task, chosen for payback', 'The work redesigned around it', 'Results compared with today'], CALL, '', 'AI project'),
 ('planning', 'Planning', 'The best plan, not the usual one.', 'Schedules, routes and stock levels worked out by math, then checked by your team.', ['Built on your real limits', 'A new plan when things change', 'Savings against last year'], CALL, '', 'Planning and optimization'),
 ('data-links', 'Data links', 'One batch. One story.', 'We connect the systems that hold your records.', ['MES, LIMS, SAP and SQL joined', 'Clean, documented data', 'Built to be validated'], CALL, '', 'Process monitoring'),
 ('ai', 'AI', 'AI that checks its work.', 'Custom AI for your decisions, with the evidence recorded.', ['Built around your question', 'Output checked and logged', 'Clear about what isn’t proven'], CALL, '', 'AI project'),
 ('data-centers', 'Data centers', 'Start on the right ground.', 'Power, land and noise screening, from the first site list through the build.', ['Substations and open land', 'Noise screening for neighbors', 'Progress evidence'], CALL, '', 'Data center build'),
 ('site-report', 'Site report', 'One parcel. One verdict.', 'Everything that matters about a site, before you spend on it.', ['Scores and constraints', 'Land and rent comparisons', 'A written verdict'], CALL, '', 'Buzi site intelligence'),
 ('area-scan', 'Area scan', 'The best 20 parcels.', 'We rank a town or corridor for exactly what you want to build.', ['Top 20, ranked for your use', 'A one-page profile of each', 'Full map access on request'], CALL, '', 'Buzi site intelligence'),
 ('watchlist', 'Watchlist', 'Hear about it first.', 'Alerts when a strong parcel sells, is rezoned or gains a competitor.', ['The places you choose', 'Sales and rezoning alerts', 'New competitors nearby'], CALL, '', 'Buzi site intelligence')],
'security': [
 ('assessment', 'Assessment', 'Find the gaps. Fix the right ones.', 'Access, devices, backups, email, exposed services and incident readiness.', ['Findings in priority order', 'A 30/60/90-day plan', 'A plain-language readout for leaders'], '$3,500', 'fixed fee, 50% deposit', 'Security and Risk Assessment'),
 ('training', 'Training', 'Make your team hard to fool.', 'Live sessions built around your company, for staff and for leaders.', ['Spotting scams and fake requests', 'Using AI tools safely', 'Practicing the first hour of an incident'], CALL, '', 'Cybersecurity training'),
 ('vmware', 'VMware', 'Renew, optimize or leave.', 'Your VMware options compared side by side, before the renewal.', ['Inventory and dependencies', 'Every assumption written down', 'A readout for leaders'], '$2,500', 'fixed fee, 50% deposit', 'VMware Options Assessment'),
 ('ai-safety', 'AI safety', 'Use AI. Keep your data.', 'Know which AI tools your staff use and what goes into them.', ['A list of tools in use', 'Clear rules for company data', 'Limits that fit your work'], CALL, '', 'AI security'),
 ('cloud', 'Cloud', 'Lock the cloud. Keep it easy.', 'We check who can reach what, and close the doors nobody needs.', ['Access and sharing review', 'Settings fixed in priority order', 'Alerts that reach a person'], CALL, '', 'Cloud security'),
 ('plant-security', 'Plants', 'Protect the line without stopping it.', 'Security for the control systems that run factories, labs and power.', ['Every controller listed', 'Plant and office kept apart', 'A practiced manual fallback'], CALL, '', 'Plant security'),
 ('support', 'Ongoing help', 'Keep it fixed.', 'We help carry out the plan, month after month.', ['Managed security', 'VMware-to-Proxmox migration', 'Compliance evidence kept in order'], CALL, '', 'Follow-on security work')],
'automation': [
 ('robotics', 'Robotics', 'Put the robot where it pays.', 'We find the station that limits your whole line, then plan the cell around it.', ['Cell concept', 'Integration and safety plan', 'The business case'], CALL, '', 'Robotics and automation'),
 ('fillers', 'Fillers', 'Fill every vial right.', 'Automation for drug product filling lines, from vial infeed to capping.', ['Fewer stops and rejects', 'Recipes and batch data in one place', 'Built to be validated'], CALL, '', 'Drug product filler automation'),
 ('bioprocess', 'USP, DSP, DP', 'One process. Connected.', 'Automation from cell culture through purification to the filled product.', ['One view of every batch', 'Smoother handovers between steps', 'Data ready for review'], CALL, '', 'USP, DSP and DP automation'),
 ('code', 'Control code', 'Same machines. More parts.', 'Shorter cycles, cleaner restarts and fewer nuisance stops.', ['A baseline of today’s line', 'One change at a time', 'Before and after, from your records'], CALL, '', 'Robotics and automation'),
 ('deltav', 'DeltaV', 'A calmer control room.', 'Smart tools for the DeltaV control system.', ['Batch review', 'Alarm load', 'Operator decisions'], CALL, '', 'Robotics and automation'),
 ('siemens', 'Siemens', 'Siemens, done cleanly.', 'New code, fixes and upgrades for Siemens control systems.', ['Code your team can read', 'Upgrades planned around production', 'Other platforms on request'], CALL, '', 'Siemens automation'),
 ('maintenance', 'Maintenance', 'Fix it before it breaks.', 'Early warnings and better repair plans for robots and machines.', ['Your worst breakdowns ranked', 'Warnings with time to act', 'Spare parts that match the risk'], CALL, '', 'Maintenance'),
 ('lights-out', 'Lights-out', 'Run while you sleep.', 'A staged path from operator-run to unattended shifts.', ['A plan in stages', 'Failure prediction', 'Manual fallback at every step'], CALL, '', 'Robotics and automation'),
 ('dental', 'Dental', 'Crowns and copings, made to fit.', 'Dentists and labs design, order, restock and 3D print in one place.', ['Crown and coping design', 'Orders, supplies and stock', 'Printing planned plate by plate'], CALL, '', 'Dental order software')],
'agriculture': A.JOBS,
'training': [
 ('ai-at-work', 'AI at work', 'Use AI like a pro.', 'Hands-on sessions with the latest AI tools, using your team’s own tasks.', ['Real tasks, finished in the session', 'What to trust and what to check', 'Rules for company data'], CALL, '', 'Training: AI at work'),
 ('ai-software', 'Software teams', 'Ship faster. Stay safe.', 'AI coding tools for software engineers, with quality built in.', ['Working with coding agents', 'Reviewing AI-written code', 'Tests before trust'], CALL, '', 'Training: AI for software teams'),
 ('ai-leader', 'AI engineers', 'From engineer to leader.', 'For AI engineers ready to lead the work, not only build it.', ['Choosing projects that pay off', 'Proving a system works', 'Explaining AI to executives'], CALL, '', 'Training: AI engineer to leader'),
 ('posture', 'Security posture', 'Know where you’re weak.', 'Teach your team to measure your defenses and improve them every month.', ['A clear picture of your gaps', 'The next fix, in order', 'An incident drill'], CALL, '', 'Training: security posture'),
 ('ai-architecture', 'AI security design', 'Build AI that’s hard to break.', 'How to design AI systems that protect your data from the start.', ['Where AI systems get attacked', 'Limits on what AI can reach', 'A design you can reuse'], CALL, '', 'Training: AI security architecture'),
 ('technicians', 'Technicians', 'Grow the technicians you can’t hire.', 'Hands-on training for the people who run and repair automated lines.', ['Fault finding on your machines', 'Robot and control basics', 'Skills signed off one by one'], CALL, '', 'Training: technicians'),
 ('change', 'Leading change', 'New tools. Willing people.', 'For managers who have to change how work gets done.', ['Why people resist, and what helps', 'Small tests before big rollouts', 'Clear roles for people and AI'], CALL, '', 'Training: leading change'),
 ('floor', 'Safer floor', 'Everyone goes home safe.', 'Practical safety for people who work near robots and machines.', ['Hazards on your own floor', 'Safe stops and restarts', 'Near misses that get reported'], CALL, '', 'Training: plant floor safety')]}

STAGE = {
'regulatory': ('lt', 'Be ready for inspection.', 'FDA letters, new plants, tech transfer and validation.', '<img class="vis" src="/assets/vials-w.webp" alt="A row of filled glass vials" width="2400" height="1000">', 'Regulatory gap review'),
'decisions': ('lt map', 'Answers you can check.', 'AI, live monitoring and site maps that show their sources.', '<img class="vis" src="/assets/map-w.webp" alt="Veches site map of central Massachusetts, with the best places in dark green" width="1800" height="1100">', 'Buzi site intelligence'),
'security': ('lt', 'Find it before they do.', 'Cybersecurity assessments and training.', '<img class="vis lock" src="/assets/lock.webp" alt="A steel padlock" width="1500" height="1300">', 'Security and Risk Assessment'),
'automation': ('lt', 'Make more. Spend less.', 'Robots and control code for the line you own.', '<canvas class="vis" data-v="robot" role="img" aria-label="A white robot arm moving green boxes to a conveyor"></canvas>', 'Robotics and automation'),
'agriculture': ('lt', '', '', '', 'Farm technology'),
'training': ('lt', 'Train the people who run it.', 'AI, security and safety training that uses your own work.', '<img class="vis cap" src="/assets/b-cap.webp" alt="A graduation cap with a green tassel" width="1500" height="1300">', 'Training: AI at work')}
NAME = {'regulatory': 'Regulatory', 'decisions': 'AI and data', 'security': 'Cybersecurity', 'automation': 'Robotics', 'agriculture': 'Agriculture', 'training': 'Training', 'dental': 'Dental'}

# the same service, told to an engineer
ENG = {**A.ENG,
'agents': ['Task and failure analysis', 'Tool access with least privilege', 'Evaluation set and human sign-off'],
'planning': ['Constraint and routing solvers', 'Demand and stock models', 'What-if runs on past data'],
'cloud': ['Identity, roles and conditional access', 'Configuration baseline and drift', 'Logging and alert routing'],
'plant-security': ['IEC 62443 zones and conduits', 'Passive asset discovery', 'Remote access and recovery tests'],
'maintenance': ['Failure modes and criticality', 'Vibration, heat and run-hour data', 'Condition-based work orders'],
'technicians': ['PLC, drive and sensor diagnosis', 'Robot recovery and safe restart', 'Skill matrix and practical checks'],
'change': ['Stakeholder and process mapping', 'Pilot design and measures', 'Training and adoption tracking'],
'fda-letter': ['21 CFR 210 and 211, EU GMP Annex 1', 'Root cause, CAPA and effectiveness checks', 'Data integrity and batch impact review'],
'transfer': ['Process and equipment gap assessment', 'CPPs, CQAs and operating ranges', 'PPQ protocol, sampling plan and report'],
'aseptic': ['Media fill interventions and worst case', 'VHP cycles with BI and CI placement', 'Filter integrity, hold times and CCIT'],
'investigations': ['MES, LIMS, SAP and SQL extraction', 'Source link for every statement', 'Human review and audit trail'],
'monitoring': ['PI, Spotfire, SQL and Python', 'SPC, capability and multivariate models', 'CPV plan and APQR inputs'],
'data-links': ['Batch genealogy and data mapping', 'ALCOA+ and audit trails', 'Documented, tested pipelines'],
'gap-review': ['21 CFR Part 11 and EU Annex 11', 'Data integrity and audit trails', 'Clause-by-clause gap matrix'],
'software': ['GAMP 5 risk-based approach', 'URS, FRS and traceability matrix', 'IQ, OQ and PQ scripts'],
'packaging': ['Seal, label and fill parameters', 'Challenge runs at the range limits', 'Statistical sampling plan'],
'inspection': ['Defect library by type and size', 'Probability of detection per defect', 'Operator versus machine study'],
'equipment': ['FAT and SAT support', 'Calibration and critical parameters', 'Deviations closed with evidence'],
'smoke': ['Airflow at rest and in operation', 'Interventions filmed from set angles', 'Turbulence and dead zones marked'],
'site-report': ['H3 grid, about 0.7 km² a cell', 'Overture Maps and FHWA traffic data', 'Measured and modeled values labeled'],
'area-scan': ['Weighted scoring you can change', 'Flood and protected land filters', 'Export of every ranked parcel'],
'watchlist': ['Monthly open-map comparison', 'Change types you choose', 'Source shown for every alert'],
'data-centers': ['Distance to substations and lines', 'ISO 9613-2 noise over real terrain', 'Open land and flood screening'],
'ai': ['Work, check, then review in a fresh run', 'Every rule measured against its limit', 'Logs you can replay'],
'assessment': ['Identity, endpoints and backups', 'SPF, DKIM and DMARC', 'Evidence register for each finding'],
'training': ['Phishing and voice fraud scenarios', 'Data rules for AI tools', 'Tabletop incident exercise'],
'vmware': ['vSphere inventory and dependencies', 'Recovery and migration limits', 'Proxmox comparison'],
'ai-safety': ['Tool and data-flow inventory', 'Access and retention settings', 'Prompt and upload rules'],
'support': ['Monthly control review', 'Proxmox migration runbook', 'Evidence kept audit-ready'],
'robotics': ['Cycle time and reach study', 'Risk assessment and safeguarding', 'Integration and acceptance tests'],
'code': ['PLC and sequence review', 'Restart and fault handling', 'Cycle data before and after'],
'fillers': ['Isolator, RABS and filler interfaces', 'Fill weight control and reject tracking', 'PLC, SCADA and recipe integration'],
'bioprocess': ['USP: bioreactors, feeds and gas', 'DSP: chromatography, TFF and buffers', 'DP: formulation, filling, freeze-drying'],
'siemens': ['TIA Portal and S7 controllers', 'PCS 7 and WinCC', 'STEP 7 migration'],
'ai-at-work': ['Prompting, tools and agents', 'Checking output against sources', 'Data handling per tool'],
'ai-software': ['Agent workflows in the repo', 'Test-first review of generated code', 'Secrets, licenses and dependencies'],
'ai-leader': ['Evaluation sets and error analysis', 'Cost, latency and failure budgets', 'Roadmaps and review cadence'],
'posture': ['Asset, identity and exposure baseline', 'Control scoring and trends', 'Tabletop incident exercise'],
'ai-architecture': ['Prompt injection and data leakage', 'Least-privilege tools and agents', 'Logging, isolation and red teaming'],
'floor': ['Task-based risk assessment', 'Lockout and safe restart', 'Near-miss reporting and review'],
'deltav': ['Batch and recipe review', 'Alarm rationalization', 'Operator display support'],
'lights-out': ['Condition monitoring', 'Fault recovery without an operator', 'Remote stop and manual fallback'],
'dental': ['Scan and STL files, margin and fit checks', 'Reorder points by use and delivery time', 'Plate nesting for resin, ceramic and metal']}
# plain-words problems on the home page
ASK = {
'regulatory': ('Pass an inspection', 'Regulatory', [('fda-letter', 'I got an FDA letter'), ('gap-review', 'I have an inspection coming'), ('equipment', 'I’m opening a new plant'), ('transfer', 'I’m moving a product to a new site'), ('aseptic', 'I need to prove sterile filling'), ('software', 'I need to validate software'), ('inspection', 'We miss defects'), ('smoke', 'I need a smoke study'), ('packaging', 'My packaging needs validation')]),
'decisions': ('Get answers from my data', 'AI and data', [('investigations', 'Investigations take too long'), ('monitoring', 'I find problems too late'), ('data-links', 'My systems don’t talk to each other'), ('agents', 'I want AI that does real work'), ('planning', 'Our plans keep falling apart'), ('ai', 'I need custom AI'), ('data-centers', 'I’m planning a data center'), ('site-report', 'Is this site worth buying?')]),
'security': ('Protect my company', 'Cybersecurity', [('assessment', 'I don’t know our risks'), ('training', 'My team needs training'), ('vmware', 'My VMware renewal is coming'), ('ai-safety', 'Staff are using AI tools'), ('cloud', 'Our cloud needs checking'), ('plant-security', 'My plant could be attacked')]),
'logistics': ('Move goods for less', 'Logistics', [('/demos/#routes', 'My routes cost too much'), ('/automation/#robotics', 'I want robots in my warehouse'), ('/decisions/#area-scan', 'Where should my warehouse go?'), ('/demos/#order', 'We order too much or too little'), ('/demos/#invoice', 'I’m worried about fake invoices'), ('/training/#floor', 'I want fewer accidents')]),
'energy': ('Cut my power bill', 'Energy', [('/demos/#power', 'My power bill is too high'), ('/decisions/#data-centers', 'I’m planning a data center'), ('/decisions/#area-scan', 'I need land near a substation'), ('/demos/#line', 'I want to catch line faults early'), ('/demos/#energy', 'Predict my building’s energy use'), ('/security/#assessment', 'My control systems need protecting')]),
'automation': ('Make more, faster', 'Robotics', [('robotics', 'Where would a robot pay off?'), ('fillers', 'My vial filler needs automation'), ('bioprocess', 'I run USP, DSP or DP'), ('code', 'My line stops too often'), ('deltav', 'My DeltaV system is hard to run'), ('siemens', 'I use Siemens'), ('lights-out', 'I want unattended shifts'), ('/dental/', 'I need crowns or copings')]),
'agriculture': ('Grow more for less', 'Agriculture', [('field-robots', 'I can’t find enough workers'), ('spray-drones', 'I spray too much'), ('watering', 'I water too much or too little'), ('dairy', 'I find sick animals too late'), ('greenhouse', 'My greenhouse runs hot and cold'), ('grain', 'I lose grain in storage'), ('food-tracking', 'A buyer wants tracking records'), ('farm-plan', 'Which fields make money?')]),
'training': ('Train my team', 'Training', [('ai-at-work', 'We should be using AI better'), ('ai-software', 'My developers need AI skills'), ('ai-leader', 'I’m an AI engineer who wants to lead'), ('posture', 'My team should know our weak spots'), ('ai-architecture', 'We’re building with AI and it must be safe'), ('technicians', 'I can’t find technicians'), ('change', 'My team resists new tools'), ('floor', 'I want fewer accidents')])}
def chooser():
    pic = {'agriculture': 'agdrone', 'automation': 'robots', 'logistics': 'warehouse', 'energy': 'lines', 'security': 'rack2', 'decisions': 'charts', 'training': 'team', 'regulatory': 'clean'}
    keys = ['decisions', 'security', 'energy', 'regulatory', 'automation', 'logistics', 'agriculture', 'training']
    page_of = {'logistics': '/industries/logistics/', 'energy': '/industries/energy-storage/'}
    tabs = ''.join(f'<button role="tab" id="t-w-{k}" aria-controls="w-{k}">{img(pic[k], alt="")}<span>{ASK[k][0]}<small>{ASK[k][1]}</small></span></button>' for k in keys)
    link = lambda k, i: i if i.startswith('/') else f'/{k}/#{i}'
    pan = ''.join(f'<div class="panel" role="tabpanel" id="w-{k}" aria-labelledby="t-w-{k}"><p class="step">{ASK[k][0]}. What’s the problem?</p><div class="ways{" four" if len(ASK[k][2]) % 4 == 0 else ""}">' + ''.join(f'<a href="{link(k, i)}">{t}</a>' for i, t in ASK[k][2]) + f'</div><a class="more" href="{page_of.get(k, f"/{k}/")}">See everything in {ASK[k][1]}</a></div>' for k in keys)
    return f'<section class="choose down" id="choose"><h2>What do you need help with?</h2><p>Pick one. We’ll take you straight there.</p><div class="areas" role="tablist" aria-label="What you need help with">{tabs}</div>{pan}<p class="unsure">Not sure? <a href="#contact" data-need="Not sure yet">Tell us in your own words</a></p></section>'
def demo(ids, title, sub):
    return f'''<section class="sec show" id="demos"><h2>{title}</h2><p class="sub">{sub}</p><div class="demo" data-demos="{ids}"><div class="pick" id="d-nav" role="group" aria-label="Demos"></div>
<div class="desk"><h3 id="d-t"></h3><p id="d-q"></p><canvas id="d-cv" role="img"></canvas><p class="hint" id="d-key"></p><div class="knobs"><div id="d-ct"></div><div aria-live="polite"><p class="dres" id="d-big"></p><p id="d-say"></p></div></div><div class="src" id="d-src" hidden><p><b>The idea</b><span id="d-by"></span></p><p><b>Our twist</b><span id="d-tw"></span></p></div><p class="hint how"><b>How it works.</b> <span id="d-how"></span></p></div></div>
<p class="fine">Made-up data. These show the method, not client results.{'' if not ids else ' <a href="/demos/">See all 16 demos</a>'}</p></section>'''
DEMO = {'regulatory': 'risk,schedule,pressure,spots,surface', 'decisions': 'factory,line,invoice,routes,order,energy,power,stock,pipe', 'security': 'security,invoice', 'automation': 'factory,schedule,pressure,line,risk,surface'}

# photo and typical price for each service. Prices: hours x published hourly rates, rounded.
PIC = {**A.PIC, 'fda-letter': 'docs', 'gap-review': 'clipboard', 'equipment': 'line', 'transfer': 'lab', 'aseptic': 'clean', 'software': 'code', 'packaging': 'bottles', 'inspection': 'vial', 'smoke': 'mop',
 'investigations': 'review', 'monitoring': 'charts', 'agents': 'coder', 'planning': 'warehouse', 'data-links': 'cables', 'ai': 'wafer', 'data-centers': 'data', 'site-report': 'town', 'area-scan': 'town2', 'watchlist': 'town3',
 'assessment': 'rack2', 'training': 'team', 'vmware': 'rack', 'ai-safety': 'desk', 'cloud': 'hall', 'plant-security': 'control', 'support': 'screens',
 'robotics': 'arm', 'fillers': 'gown', 'bioprocess': 'process', 'code': 'plc', 'deltav': 'control2', 'siemens': 'wiring', 'maintenance': 'repair', 'lights-out': 'robots', 'dental': 'crown',
 'ai-at-work': 'laptops', 'ai-software': 'code', 'ai-leader': 'speaker', 'posture': 'rack', 'ai-architecture': 'cables2', 'technicians': 'tech', 'change': 'talk', 'floor': 'cell'}
COST = {**A.COST, 'fda-letter': '$12,000 to $120,000', 'gap-review': '$6,000 to $12,000', 'equipment': '$40,000 to $90,000', 'transfer': '$40,000 to $90,000', 'aseptic': '$15,000 to $30,000', 'software': '$15,000 to $30,000', 'packaging': '$8,000 to $20,000', 'inspection': '$15,000 to $30,000', 'smoke': '$12,000 to $24,000',
 'investigations': '$16,000 to $33,000', 'monitoring': '$22,000 to $33,000', 'agents': '$30,000 to $47,000', 'planning': '$14,000 to $33,000', 'data-links': '$33,000 to $50,000', 'ai': '$30,000 to $47,000', 'data-centers': '$6,000 to $25,000', 'site-report': '$1,500 to $4,000', 'area-scan': '$3,000 to $10,000',
 'training': '$2,500 to $7,000', 'ai-safety': '$3,000 to $12,000', 'cloud': '$3,000 to $12,000', 'plant-security': '$20,000 to $60,000', 'support': '$1,500 to $6,000 a month',
 'robotics': '$8,000 to $30,000', 'fillers': '$25,000 to $90,000', 'bioprocess': '$35,000 to $110,000', 'code': '$7,000 to $40,000', 'deltav': '$35,000 to $120,000', 'siemens': '$7,000 to $40,000', 'maintenance': '$22,000 to $33,000', 'lights-out': '$20,000 to $60,000', 'dental': '$6,000 to $25,000 to set up',
 **{k: '$2,500 to $7,000 a course' for k in ('ai-at-work', 'ai-software', 'ai-leader', 'posture', 'ai-architecture', 'technicians', 'change', 'floor')}}
NOTE = {'robotics': 'for the plan. Robot cells usually cost $50,000 to $500,000'}
# the demo that fits each service, and a page of its own where there is one
TRY = {'fda-letter': 'risk', 'gap-review': 'risk', 'equipment': 'pressure', 'transfer': 'schedule', 'aseptic': 'spots', 'packaging': 'surface', 'inspection': 'spots', 'investigations': 'factory', 'monitoring': 'line', 'agents': 'invoice', 'planning': 'routes', 'data-links': 'order', 'ai': 'energy', 'data-centers': 'power',
 'training': 'invoice', 'cloud': 'security', 'plant-security': 'security', 'ai-safety': 'security', 'robotics': 'factory', 'fillers': 'schedule', 'bioprocess': 'pressure', 'code': 'schedule', 'deltav': 'pressure', 'siemens': 'pressure', 'maintenance': 'line', 'lights-out': 'risk'}
OPEN = {**A.OPEN, 'dental': ('/dental/', 'Try an order'), 'robotics': ('/industries/car-plants/', 'See robot cells'), 'site-report': ('/map/', 'Try the map'), 'area-scan': ('/map/', 'Try the map'), 'watchlist': ('/map/#watch', 'Get updates'), 'assessment': ('#self-check', 'Check yourself first')}
def head(k): c, t, p, vis, need = STAGE[k]; return f'<section class="top"><h1>{t}</h1><p>{p}</p></section>'

def tablist(label, items):
    return f'<div class="seg" role="tablist" aria-label="{label}" hidden>' + ''.join(f'<button role="tab" id="t-{i}" aria-controls="{i}">{n}</button>' for i, n in items) + '</div>'

def jobs(k, title):
    o = f'<section class="sec jobs" id="services"><h2>{title}</h2>' + tablist('Services', [(j[0], j[1]) for j in JOBS[k]])
    ids = DEMO.get(k, '').split(',')
    for j in JOBS[k]:
        i, d = j[0], TRY.get(j[0]); li = lambda L: ''.join(f'<li>{g}</li>' for g in L)
        x = f'<a class="btn out" href="{OPEN[i][0]}">{OPEN[i][1]}</a>' if i in OPEN else '<a class="btn out" href="#demos">Try the demo</a>' if d in ids else ''
        pic = img(PIC[i])
        o += (f'<div class="panel" role="tabpanel" id="{i}" aria-labelledby="t-{i}" data-pick="{e(j[7])}"{f""" data-demo="{d}" """ if d in ids else ""}><div class="job"><div class="pic">{pic}</div><h3>{j[2]}</h3><p>{j[3]}</p>'
              f'<div class="who" role="group" aria-label="Show details for"><button data-who="lead" aria-pressed="true">For leaders</button><button data-who="eng" aria-pressed="false">For engineers</button></div><ul class="lead-list">{li(j[4])}</ul><ul class="eng-list">{li(ENG[i])}</ul>'
              f'<p class="price">{COST.get(i, j[5])}<small>{NOTE.get(i) or j[6] or ("fixed before we start" if i in COST else "")}</small></p><div class="go"><a class="btn" href="#contact" data-need="{e(j[7])}">Get a quote</a>{x}</div></div></div>')
    o += '<p class="lost"><a class="more bk" href="/#economy">Not this? Pick something else</a></p>'
    return o

NEEDS = ['Not sure yet', 'Oil and gas', 'FDA letter repair', 'Deviation investigations', 'Process monitoring', 'Planning and optimization', 'Technology transfer', 'Robotics and automation', 'Logistics', 'Energy', 'Farm technology', 'Food tracking', 'Drug product filler automation', 'USP, DSP and DP automation', 'Siemens automation', 'Maintenance', 'Crowns or copings', 'Dental order software', 'Security and Risk Assessment', 'Cybersecurity training', 'VMware Options Assessment', 'AI security', 'Cloud security', 'Plant security', 'Follow-on security work', 'Buzi site intelligence', 'Full map access', 'Buzi Watch membership', 'Data center build', 'AI project'] + [j[7] for j in JOBS['training']] + ['Regulatory gap review', 'Validation and qualification', 'Smoke study', 'Plan for my business', 'Join the team']
SHOW = {'Buzi site intelligence': 'Site report, scan or watchlist', 'Buzi Watch membership': 'Monthly town updates', 'Follow-on security work': 'Ongoing security help'}
CONTACT = '''<section class="sec talk down" id="contact"><div><h2>Send us a message.</h2><p>We read every one. Then a 20-minute call, a written plan and one fixed price.</p></div>
<form id="lead" novalidate><div class="two"><label>Name<input id="f-name" name="name" autocomplete="name" required maxlength="80"></label><label>Company<input id="f-org" name="company" autocomplete="organization" maxlength="120"></label></div>
<label>Your email, so we can reply<input id="f-email" type="email" name="email" autocomplete="email" required maxlength="120"></label><label>I need help with<select id="f-need" name="need">''' + ''.join(f'<option value="{e(n)}">{SHOW.get(n, n)}</option>' for n in NEEDS) + '''</select></label>
<label>Message<textarea id="f-notes" name="message" rows="5" required maxlength="4000"></textarea></label>
<div class="codebox"><label for="f-check">Type this code to send: <b id="f-code" aria-live="polite"></b></label><input id="f-check" inputmode="numeric" autocomplete="off" maxlength="4" required></div><input class="vh" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn">Send message</button><p id="note" role="status">Goes straight to our inbox through FormSubmit. Please leave out passwords and patient details.</p></form></section>'''

DIR = ''.join(f'<div><h3>{NAME[k]}</h3>' + ''.join(f'<a href="/{k}/#{x[0]}">{x[1]}</a>' for x in JOBS[k]) + '</div>' for k, _ in TABS) + '<div><h3>Veches</h3><a href="/#choose">Find what you need</a><a href="/industries/logistics/">Logistics</a><a href="/industries/power-plants/">Energy</a><a href="/industries/">Your business</a><a href="/cases/">Case studies</a><a href="/skills/">Skills</a><a href="/dental/">Dental orders</a><a href="/demos/">Demos</a><a href="/map/">Site map</a><a href="/map/#coverage">US and Europe</a><a href="/map/#watch">Town updates</a><a href="/join/">Join the team</a><a href="/app/">Get the app</a><a href="/credits/">Photo credits</a><a href="#contact">Send a message</a></div>'

def page(path, title, desc, body, scripts='', tools=False, cur=None, contact=True, foot='', bar=None):
    tab = lambda u, n, on: f'<a href="{u}"{" aria-current=page" if on else ""}>{n}</a>'
    label = dict(TABS)
    nav = ''.join(tab(m[1], m[0], False) if isinstance(m, tuple) else tab(f'/{m}/', label[m], m == cur) for m in MENU) + tab('/cases/', 'Case studies', path == 'cases') + tab('/skills/', 'Skills', path == 'skills') + tab('/industries/', 'Industries', path.startswith('industries')) + tab('/demos/', 'Demos', path == 'demos')
    url = 'https://vechesllc.com/' + (path + '/' if path else '')
    ld = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Veches LLC","url":"https://vechesllc.com/","logo":"https://vechesllc.com/assets/icon-512.png","email":"info@vechesllc.com","areaServed":["US","Europe"]}</script>' if not path else ''
    local = f'<div class="sub-bar"><a class="bk" href="/#economy">All<span>&nbsp;services</span></a><a class="name" href="/{bar or cur}/">{NAME[bar or cur]}</a><a class="btn" href="#contact">Get a quote</a></div>' if cur else ''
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
{scripts}{'<script src="/demos.js"></script>' if 'class="demo"' in body else ''}<script src="/site.js"></script></body></html>
'''
    d = ROOT / path; d.mkdir(parents=True, exist_ok=True); (d / 'index.html').write_text(h)

T = (ROOT / 'src/tools.html').read_text(); tool = lambda n: T.split(f'<!--{n}-->')[1].split('<!--/-->')[0]
more = lambda k: f'<a class="btn" href="/{k}/">Learn more</a><a class="btn out" href="#contact" data-need="{e(STAGE[k][4])}">Get a quote</a>'
quote = lambda k: f'<a class="btn" href="#contact" data-need="{e(STAGE[k][4])}">Get a quote</a><a class="btn out" href="#services">See services</a>'

SRC = {'fed': 'https://www.federalreserve.gov/releases/g17/20261216/g17.pdf', 'bls': 'https://www.bls.gov/charts/employment-situation/employment-by-industry-monthly-changes.htm', 'src': 'https://sourceglobalresearch.com/market-update/service-line-forecasts-for-2026-where-are-clients-set-to-spend', 'sec': 'https://sourceglobalresearch.com/market-update/sector-hotspots-for-2026-where-should-firms-invest', 'eu': 'https://ec.europa.eu/eurostat/web/products-euro-indicators/w/4-15122026-ap', 'mich': 'https://www.advisorperspectives.com/dshort/updates/2026/12/18/consumer-sentiment-university-michigan-december-2026-final-report', 'eures': 'https://www.globalsponsorhub.com/blog/where-skills-are-short-2026', 'pharma': 'https://sourceglobalresearch.com/market-update/the-sector-stories-shaping-2026-growth-pinpointing-the-opportunities-for-consulting-firms'}
ABOUT = '<section class="sec about" id="about"><h2>The skills companies can’t find.</h2><p class="sub">We build project teams around them. Specialists join by project.</p><div>' + ''.join(f'<article><b>{x[3]}</b><p>{x[1]}: {x[4]}</p></article>' for x in S.SKILLS if x[0] in ('engineering', 'ai', 'cyber', 'data', 'trades', 'health')) + f'</div><p class="go"><a class="more" href="/skills/">See all {len(S.SKILLS)} skills and the reports</a><a class="more" href="/join/">Join the team</a></p></section>'
page('', 'Veches: help for every part of the economy', 'From farms, drilling and power to factories, pharma, data centers, construction and shops: AI, automation, logistics, security and validation help in the US and Europe.',
 E.html() + FD.grid() + chooser() + f'<section class="nums down"><div><b>72%</b><span>of employers struggle to find the skills they need</span></div><div><b>15%</b><span>growth in AI consulting forecast for 2026</span></div><div><b><a href="/cases/">{len(K.CASES)}</a></b><span>common problems, with the steps to solve them</span></div><div><b>20 min</b><span>first call, then a written price</span></div><p class="fine">Sources: <a href="{S.REPORTS["Manpower"][1]}">ManpowerGroup, 41 countries, 2026</a> and <a href="{SRC["src"]}">Source Global Research</a>.</p></section>' +
 demo('schedule,routes,power,order,invoice', 'See the money.', 'Five tools built on proven ideas. Move a control and the savings change.').replace('sec show', 'sec show down', 1) + FD.proof() + ABOUT.replace('sec about', 'sec about down', 1), '<script src="/economy.js"></script>')
for k in FD.ORDER:
    f = FD.F[k]; page(f'industries/{f[0]}', f'{f[1]}: machines, plan and price | Veches', f'{f[2]} {f[3]} See the machines we would use, how they go in, and typical prices.', FD.page_html(k, E.LINKS), '<script src="/field.js"></script>')
page('credits', 'Photo credits | Veches', 'Photographers whose work appears on this site.', FD.credits(), contact=False)
page('regulatory', 'FDA letters, validation and tech transfer | Veches', 'FDA warning letter and 483 repair, GMP gap reviews, new plant qualification, technology transfer, sterile filling and software validation.',
 head('regulatory') + jobs('regulatory', 'Choose what you need to prove.') + '<p class="fine">Advisory support. Not a certification or legal advice.</p></section>' + demo(DEMO['regulatory'], 'Try it yourself.', 'The demo follows the service you picked. Move a control and the answer changes.'), cur='regulatory')
page('decisions', 'AI, process monitoring and site reports | Veches', 'Faster deviation investigations, live process monitoring, connected plant data, custom AI and site reports.',
 head('decisions') + jobs('decisions', 'Choose what you need to know.') + '<p class="fine">Scores come from open data and models. Not an appraisal or investment advice. Licensed engineering stays with your design team.</p></section>' + demo(DEMO['decisions'], 'Try it yourself.', 'The demo follows the service you picked. Move a control and the answer changes.'), cur='decisions')
page('security', 'Cybersecurity assessments and training | Veches', 'Fixed-fee security assessments, staff training, VMware options and safe use of AI, in plain language.',
 head('security') + jobs('security', 'Assess. Train. Keep it fixed.') + '<p class="fine">No active testing without your written authorization. An assessment is not a compliance certification.</p></section>' + demo(DEMO['security'], 'Catch the attackers.', 'Working demos. Change what your team can review.') + tool('check'),
 '<script src="/check.js"></script>', True, 'security')
page('automation', 'Robotics and factory automation | Veches', 'Robot cells, control code, DeltaV tools, lights-out shifts and dental lab automation.',
 head('automation') + jobs('automation', 'Choose where to start.') + '</section>' + demo(DEMO['automation'], 'Try it yourself.', 'The demo follows the service you picked. Move a control and the answer changes.'), cur='automation', foot='<p>DeltaV is a trademark of Emerson. Siemens, TIA Portal, SIMATIC, STEP 7 and WinCC are trademarks of Siemens. Veches is independent and not affiliated with or endorsed by either.</p>')
page('dental', 'Dental crowns, copings and order software | Veches', 'Design, order, restock and 3D print crowns and copings. Software and support for dentists and dental labs.', D.html(), '<script src="/dental.js"></script>', cur='automation', bar='dental')
page('agriculture', 'Agriculture: robots, drones, water and food tracking | Veches', 'Spray drones, self-driving tractors, watering plans, dairy sensors, greenhouses, grain storage and food tracking, with prices and free planning tools.',
 A.top() + jobs('agriculture', 'Choose where to start.') + '</section>' + A.rest(), '<script src="/farm.js"></script><script src="/field.js"></script>', cur='agriculture')
page('map', 'Free site map tool | Veches', 'Say what you want to build and see the best places. Free within 30 km of Worcester, Massachusetts.', tool('map'),
 '<script src="/map.js"></script><script src="/coverage.js"></script><script src="/watch.js"></script>', True, 'decisions', foot='<p>Map data: Overture Maps Foundation, OpenStreetMap contributors, FHWA HPMS 2024. Rental data: Inside Airbnb, CC BY 4.0.</p>')
STATS = [('1 in 3 <i>→</i> 1 in 24', 'workers who fell for a test phishing email, before and after a year of training', 'KnowBe4, 2026. KnowBe4 sells this training.', 'https://blog.knowbe4.com/2026-phishing-industry-benchmarking-report'),
 ('42% fewer', 'injury claims from trained construction workers aged 16 to 24', 'CDC library, 2004. Across all ages it was 12%, which could be chance.', 'https://stacks.cdc.gov/view/cdc/193650'),
 ('19% less likely', 'to click a phishing email after finishing hands-on training', 'UC San Diego, 2025. Few people finished it, and passive training barely helped.', 'https://sysnet.ucsd.edu/~voelker/pubs/phishtrain-oakland25.pdf'),
 ('68%', 'of companies that were breached had no AI policy in place', 'IBM, 2026, reported by ComplexDiscovery.', 'https://complexdiscovery.com/?p=67974')]
page('training', 'AI, security and safety training | Veches', 'Hands-on training in AI tools, AI engineering, security posture, AI security design and plant floor safety.',
 head('training') + jobs('training', 'Choose who to train.') + '</section><section class="sec g stats" id="proof"><h2>Training works. When people practice.</h2><p class="sub">So our sessions are hands-on.</p><div>' + ''.join(f'<article class="rise"><b>{n}</b><p>{t}</p><a href="{u}">{s}</a></article>' for n, t, s, u in STATS) + '</div></section>', cur='training')
import json
BPIC = {'farm': 'combine', 'car': 'cars', 'robot': 'robots', 'data': 'data', 'clinic': 'clinic', 'energy': 'lines', 'glass': 'homes', 'pharma': 'clean', 'build': 'build', 'ware': 'warehouse', 'oil': 'drill', 'retail': 'shops', 'gas': 'gas', 'food': 'kitchen', 'guard': 'screens', 'plantfood': 'bottles'}
page('industries', 'Your business | Veches', 'Pick your business, from factories, warehouses and energy to clinics, shops and restaurants, and see what we can set up, secure and automate.',
 '<section class="sec own" id="own"><h1>What’s your business?</h1><p class="sub">Pick it. We’ll show you what helps.</p><div class="biz" id="biz" role="group" aria-label="Your business">' + ''.join(f'<button data-b="{k}" aria-pressed="false">{img(BPIC[v[1]], alt="")}<span>{v[0]}</span></button>' for k, v in BIZ.items()) + '</div><p class="fine">Listed by growth, not size: consulting demand, factory output and jobs. <a href="/cases/#method">See the numbers</a></p></section>'
 '<section class="sec g plan" id="plan-for" hidden><div class="who" role="group" aria-label="Where are you now"><button data-stage="open" aria-pressed="true">I’m opening one</button><button data-stage="run" aria-pressed="false">I already run one</button></div><h2 id="b-name" tabindex="-1"></h2><p class="sub">Tap what you want. We’ve picked three to start.</p><div class="help" id="help" role="group" aria-label="What you want help with"></div>'
 '<div class="sum"><div><h3>Free tools to try now</h3><div id="free"></div></div><div><h3 id="count" aria-live="polite"></h3><button class="btn" id="ask-plan">Get this plan quoted</button></div></div></section>'
 '<script type="application/json" id="b-data">' + json.dumps({'help': {k: v for k, v in HELP.items()}, 'first': FIRST, 'biz': {k: [v[0], v[2], v[3]] for k, v in BIZ.items()}}, ensure_ascii=False, separators=(',', ':')) + '</script>', '<script src="/industries.js"></script>')
CLASH = '''<section class="sec clash" id="files"><h2>A pipe hits a duct. Fix it.</h2><p class="sub">Our file checker finds clashes in 3D models. Move the pipe until every line is clear.</p><div class="rig"><svg id="p-view" viewBox="0 0 700 440" role="img" aria-label="3D view of a pipe, a duct and a beam. Drag to turn it."></svg><div class="ctl"><label for="p-h">Pipe height <output id="p-ho"></output></label><input id="p-h" type="range" min="2500" max="4300" step="10" value="3100"><label for="p-g">Gap between pipe sections <output id="p-go"></output></label><input id="p-g" type="range" min="0" max="400" step="10" value="50"><ul id="p-c3" aria-live="polite"></ul><div class="go"><button class="btn" id="p-fix3">Show a fix</button><button class="btn out" id="p-re3">Start over</button></div></div></div><p class="fine">Sample data. The checks support an engineer’s review and don’t replace it.</p></section>'''
page('demos', 'Working demos | Veches', 'Sixteen working demos for scheduling, delivery, power, fraud, inspection and automation problems. Move a control and the answer changes.',
 demo('', 'Try the work.', 'The first five show the money. Pick one and move the controls.').replace('<h2>', '<h1>', 1).replace('</h2>', '</h1>', 1) + CLASH, '<script src="/clash.js"></script>')
page('app', 'Get the Veches app', 'Put Veches on your phone or computer, free.', '''<section class="sec"><h2>Veches on your phone.</h2><p class="sub">Free. No account.</p><div class="phone">
<div><h3>iPhone and iPad</h3><ol><li>Open vechesllc.com in Safari</li><li>Tap Share</li><li>Tap Add to Home Screen</li></ol></div>
<div><h3>Android</h3><ol><li>Open vechesllc.com in Chrome</li><li>Open the three-dot menu</li><li>Tap Add to Home screen, then Install</li></ol></div>
<div><h3>Computer</h3><p>In Chrome or Edge, use the install icon in the address bar.</p><button class="btn" id="install" hidden>Install Veches</button><p id="appmsg" role="status"></p></div></div></section>''', contact=False)
def case(n, c):
    i, sec, h, title, prob, steps, get, skill, fit, demo, cost = c
    pt = K.score(sec, h)
    inp = ''.join(f'<label>{e(l.rstrip("%").rstrip(", ") + (" (%)" if l.endswith("%") else ""))}<input type="number" min="0" max="{m}" step="any" value="{v}"{" data-p=1" if l.endswith("%") else ""}></label>' for l, v, m in cost)
    more_ = f'<a class="more" href="{demo}">{"Open the map" if demo == "/map/" else "Check yourself" if "self-check" in demo else "Try the demo"}</a>' if demo else ''
    return (f'<li id="{i}" data-help="{h}" data-sector="{sec}" data-skills="{" ".join(S.needed(sec, h))}"><details><summary><b class="no">{n}</b><span class="tt"><h3>{title}</h3><small>{K.SECTOR[sec][0]} · {K.HELP[h][0]}</small></span><span class="dem" title="Demand score {pt} of 100"><i style="--v:{pt}%"></i><em>{pt}</em></span></summary>'
      f'<div class="cbody"><div><p class="lead-p">{prob}</p><h4>How we solve it</h4><ol>{"".join(f"<li>{x}</li>" for x in steps)}</ol><h4>What you get</h4><p>{get}</p><h4>Skills it takes</h4><p class="sk">{"".join(f'<a href="/skills/#{x}">{S.NAME[x]}</a>' for x in S.needed(sec, h))}</p></div>'
      f'<div class="cost"><h4>What is it costing you?</h4>{inp}<p>Cost a year<output></output></p><small>Example numbers. Put in yours.</small><div class="go"><a class="btn" href="#contact" data-case>Ask about this</a>{more_}</div></div></div></details></li>')
_n = lambda v: '<span class="na">average used</span>' if v is None else f'{v:+g}%'
_rows = ''.join(f'<tr><th scope="row">{v[0]}</th><td>{_n(v[1])}</td><td>{_n(v[2])}</td><td>{_n(v[3])}</td><td>{_n(v[4])}</td><td><b>{K.sector_score(k)}</b></td></tr>' for k, v in sorted(K.SECTOR.items(), key=lambda x: -K.sector_score(x[0])))
_chips = lambda f, items: ''.join(f'<button data-f="{f}" data-v="{k}" aria-pressed="false">{n}</button>' for k, n in items)
_used = {c[1] for c in K.CASES}
page('cases', f'{len(K.CASES)} business problems and how to solve them | Veches', 'Case studies for US and European companies, ranked by published growth in consulting demand, output and jobs.',
 f'''<section class="sec cs"><h1>{len(K.CASES)} problems. How we’d solve each one.</h1><p class="sub">Ranked by where demand is growing in the US and Europe.</p>
<div class="why4"><a href="{SRC['src']}"><b>15%</b><span>growth in AI consulting this year. Cybersecurity follows at 12%.</span><small>Source Global Research, 2026 forecast</small></a><a href="{SRC['fed']}"><b>+13.7%</b><span>US chip output in a year. All industry grew 1.8%.</span><small>Federal Reserve, November 2026</small></a><a href="{SRC['bls']}"><b>+332,700</b><span>US health care jobs in a year.</span><small>BLS, November 2026</small></a><a href="{SRC['mich']}"><b>56.4</b><span>US consumer mood, up from 52.9 a year ago but still low. Shops rank lower.</span><small>University of Michigan, December 2026</small></a></div>
<div class="filt"><label class="vh" for="c-q">Search case studies</label><input id="c-q" type="search" placeholder="Search a problem"><label class="vh" for="c-sector">Industry</label><select id="c-sector"><option value="">All industries</option>{"".join(f'<option value="{k}">{v[0]}</option>' for k, v in sorted(K.SECTOR.items(), key=lambda x: x[1][0]) if k in _used)}</select><label class="vh" for="c-skill">Skill</label><select id="c-skill"><option value="">All skills</option>{"".join(f'<option value="{x[0]}">{x[1]}</option>' for x in S.SKILLS if any(x[0] in S.needed(c[1], c[2]) for c in K.CASES))}</select><div role="group" aria-label="Kind of help">{_chips('help', [(k, v[0]) for k, v in K.HELP.items() if any(c[2] == k for c in K.CASES)])}</div></div>
<p class="cnt"><span id="c-n" role="status"></span><span>Demand score, 0 to 100</span></p><ol id="case-list">{"".join(case(n, c) for n, c in enumerate(K.CASES, 1))}</ol>
<p class="fine">These are worked examples, not client results. Rules change, so we check them again before any project.</p></section>
<section class="sec g cs" id="method"><h2>How we ranked them.</h2><p class="sub">Four published numbers, equal weight. What we already know how to do doesn’t change the order.</p><div class="tw" tabindex="0" role="region" aria-label="Growth by industry"><table><thead><tr><th scope="col">Industry</th><th scope="col">Consulting demand, 2026</th><th scope="col">US output</th><th scope="col">Europe output</th><th scope="col">US jobs</th><th scope="col">Score</th></tr></thead><tbody>{_rows}</tbody></table></div>
<p class="fine">Each case also counts growth in the kind of help: {", ".join(f"{v[0]} {v[1]}%" for v in K.HELP.values() if v[0] != "People")}. US and Europe output are averaged first. Every number is then scaled from 0 to 1, falling numbers count as 0, and the four are averaged. Where nothing is published for an industry, we use the average for the whole economy. Some industries use the closest group: oil and gas uses all mining for US output, factories share one consulting figure, medical devices use health care, defense uses transport equipment jobs, metals and medical devices use all manufacturing jobs, and data centers use construction. Europe figures are for broad groups of goods, not single industries.</p><p class="fine">Sources: consulting growth by <a href="{SRC['src']}">service</a>, <a href="{SRC['sec']}">sector</a> and <a href="{SRC['pharma']}">pharma</a>, Source Global Research. <a href="{SRC['fed']}">US output</a>, Federal Reserve, November 2026. <a href="{SRC['eu']}">Europe output</a>, Eurostat, October 2026. <a href="{SRC['bls']}">US jobs</a>, BLS, November 2026.</p></section>''', '<script src="/cases.js"></script>')
def skill(x):
    i, n, reps, num, say, helps = x
    tags = ''.join(f'<a href="{S.REPORTS[k][1]}">{k}</a>' for k in reps)
    return f'<article id="{i}"><h3>{n}</h3><b>{num}</b><p>{say}</p><p class="reps"><span>{f"Named in {len(reps)} of 8 reports" if reps else "Added from FDA data"}</span>{tags}</p><div class="hl">' + ''.join(f'<a class="more" href="{u}">{t}</a>' for t, u in helps) + '</div></article>'
page('skills', f'{len(S.SKILLS)} skills companies can’t find | Veches', 'The skills that major reports say are short or growing fastest in the US and Europe, and how Veches helps with each one.',
 f'<section class="sec about skills"><h1>The skills companies can’t find.</h1><p class="sub">We checked eight major reports. The skills named most often come first.</p><div>{"".join(skill(x) for x in S.SKILLS)}</div><p class="go"><a class="btn" href="#contact" data-need="Not sure yet">Tell us what you’re missing</a><a class="more" href="/join/">Have one of these skills? Join us</a></p><p class="fine">Reports: ' + ', '.join(f'<a href="{u}">{n}</a>' for n, u in S.REPORTS.values()) + '. The energy report is linked through news coverage. Reports count skills in different ways, so compare the order, not the numbers.</p></section>')
ROLES = [('AI engineers', 'Build AI that finishes a task and shows its work.'), ('Data scientists and engineers', 'Join plant, business and lab data, and find what matters.'), ('Security and cloud engineers', 'Find gaps, fix them and keep watch.'), ('Control system security', 'Protect plants without stopping them.'), ('Electrical and automation engineers', 'Design, program and start up lines.'), ('Robotics and maintenance technicians', 'Keep automated lines running, and teach others to.'), ('Planning and supply chain analysts', 'Turn limits and demand into better plans.'), ('Software engineers', 'Ship tested tools that connect to real systems.'), ('Validation and former FDA experts', 'Get plants, products and software through inspection.'), ('Health care operations', 'Improve labs, schedules and records with clinical teams.'), ('Agronomists and farm technicians', 'Set up drones, sensors and machines, and teach farm crews to run them.'), ('Dairy and livestock advisers', 'Turn herd data into healthier animals and calmer mornings.'), ('Food safety specialists', 'Build tracking records and run recall drills.'), ('Data center commissioning', 'Test power, cooling and controls before opening day.'), ('Trainers and change leaders', 'Help teams learn new tools and keep using them.')]
page('join', 'Join the team | Veches', 'Project work with Veches for AI, data, security, engineering, maintenance, planning, health care, validation and training experts.', '<section class="sec about join"><h1>Do the work you’re best at.</h1><p class="sub">We’re building a network of specialists for client projects in the US and Europe.</p><div>' + ''.join(f'<article><h3>{t}</h3><p>{p}</p></article>' for t, p in ROLES) + '</div><p class="go"><a class="btn" href="#contact" data-need="Join the team">Tell us what you do</a></p><p class="fine">Contract work, by project. We’ll contact you when a project fits your experience.</p></section>')
urls = ''.join(f'<url><loc>https://vechesllc.com/{p}</loc><lastmod>2026-12-25</lastmod></url>' for p in ['', 'regulatory/', 'decisions/', 'security/', 'automation/', 'training/', 'industries/', 'cases/', 'skills/', 'join/', 'dental/', 'agriculture/', 'demos/', 'credits/', *[f'industries/{FD.F[k][0]}/' for k in FD.ORDER], 'map/', 'app/'])
(ROOT / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>\n')
