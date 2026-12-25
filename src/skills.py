"""Skills on /skills/. Order: how many of the eight reports name the skill as short or fast growing, then the size of the number."""
REPORTS = {
'WEF': ('World Economic Forum, Future of Jobs 2025', 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/'),
'Manpower': ('ManpowerGroup, Talent Shortage 2026', 'https://www.manpowergroup.com/en/news-releases/news/global-talent-shortage-reaches-turning-point-as-ai-skills-claim-top-spot'),
'McKinsey': ('McKinsey Global Institute, September 2026', 'https://www.mckinsey.com/mgi/our-research/workforce-in-motion-skills-and-pathways-to-future-jobs-in-the-united-states'),
'BLS': ('US Bureau of Labor Statistics, 2024 to 2034', 'https://www.bls.gov/opub/mlr/2026/article/industry-and-occupational-employment-projections-overview.htm'),
'ISC2': ('ISC2, Cybersecurity Workforce Study 2026', 'https://www.isc2.org/insights/2026/12/2026-isc2-cybersecurity-workforce-study'),
'ELA': ('European Labour Authority, EURES 2025', 'https://www.ela.europa.eu/sites/default/files/2026-06/labour-shortages-report-ela-2025.pdf'),
'IEA': ('International Energy Agency, World Energy Employment 2026', 'https://theprint.in/economy/global-energy-sector-has-a-problem-more-jobs-but-not-enough-skilled-workers/3128054/'),
'Deloitte': ('Deloitte, 2027 Manufacturing Outlook', 'https://www.deloitte.com/us/en/insights/industry/manufacturing-industrial-products/manufacturing-industry-outlook.html')}
# id, skill, reports, number, what it says, help (label, link)
SKILLS = [
('engineering', 'Engineering', ['Manpower', 'ELA', 'BLS', 'IEA', 'Deloitte'], '16 of 28', 'European countries are short of electrical engineers', [('Robot cells', '/automation/#robotics'), ('Control code', '/automation/#code'), ('New plants', '/regulatory/#equipment')]),
('ai', 'AI and machine learning', ['WEF', 'Manpower', 'McKinsey', 'ISC2'], '#1', 'hardest skill to find worldwide, and the fastest growing', [('AI agents', '/decisions/#agents'), ('Custom AI', '/decisions/#ai'), ('AI safety', '/security/#ai-safety')]),
('ai-literacy', 'Using AI well', ['McKinsey', 'Manpower', 'WEF'], '11×', 'more US job posts ask for it than in 2022', [('AI at work', '/training/#ai-at-work'), ('AI for software teams', '/training/#ai-software')]),
('cyber', 'Cybersecurity', ['WEF', 'BLS', 'ISC2'], '+28.5%', 'US security analyst jobs by 2034', [('Security assessment', '/security/#assessment'), ('Plant security', '/security/#plant-security'), ('Security training', '/security/#training')]),
('data', 'Data science', ['BLS', 'WEF', 'Manpower'], '+33.5%', 'US data scientist jobs by 2034', [('Live monitoring', '/decisions/#monitoring'), ('Data links', '/decisions/#data-links')]),
('trades', 'Electricians and technicians', ['ELA', 'IEA', 'Deloitte'], '21 of 28', 'European countries are short of building electricians', [('Technician training', '/training/#technicians'), ('Safer floor', '/training/#floor')]),
('people', 'Leading change', ['WEF', 'Manpower', 'McKinsey'], '5×', 'more US job posts ask for adaptability than in 2022', [('Leading change', '/training/#change'), ('AI engineer to leader', '/training/#ai-leader')]),
('production', 'Manufacturing and production', ['Manpower', 'Deloitte'], '66%', 'of manufacturers find skilled production roles very hard to fill', [('Lights-out shifts', '/automation/#lights-out'), ('Fillers', '/automation/#fillers')]),
('maintenance', 'Maintenance and repair', ['Deloitte', 'IEA'], '60%', 'of manufacturers find repair technicians very hard to fill', [('Maintenance', '/automation/#maintenance'), ('Technician training', '/training/#technicians')]),
('health', 'Health care', ['ELA', 'BLS'], '+23.2%', 'US health services manager jobs by 2034', [('Lab results on time', '/cases/#health-lab'), ('Safe AI for notes', '/cases/#health-ai'), ('Staff schedules', '/cases/#health-staff')]),
('software', 'Software and IT', ['Manpower', 'BLS'], '+15.8%', 'US computer systems design jobs by 2034', [('AI for software teams', '/training/#ai-software'), ('Software you can prove', '/regulatory/#software')]),
('cloud', 'Cloud and security operations', ['ISC2'], '31%', 'of security professionals say their team needs cloud security skills', [('Cloud security', '/security/#cloud'), ('Ongoing help', '/security/#support')]),
('planning', 'Planning and optimization', ['BLS'], '+21.5%', 'US operations research jobs by 2034', [('Planning', '/decisions/#planning'), ('Line schedule demo', '/demos/#schedule')]),
('marketing', 'Sales and marketing', ['Manpower'], '18%', 'of employers call it hardest to find', [('Pick your business', '/industries/')]),
('supply', 'Supply chain', ['BLS'], '+17%', 'US logistics jobs by 2034', [('Logistics plan', '/industries/#warehouse'), ('Routes demo', '/demos/#routes'), ('Stock demo', '/demos/#stock')]),
('quality', 'Quality and validation', [], '318', 'FDA drug warning letters in a year, up from 177. The eight reports don’t rank this skill.', [('FDA letters', '/regulatory/#fda-letter'), ('Tech transfer', '/regulatory/#transfer'), ('Inspection', '/regulatory/#inspection')])]
NAME = {s[0]: s[1] for s in SKILLS}
_H = {'ai': ['ai', 'data'], 'cyber': ['cyber', 'cloud'], 'data': ['data', 'software'], 'rules': ['quality', 'engineering'], 'ops': ['engineering', 'planning'], 'tech': ['engineering', 'software']}
_S = {'farm': 'planning', 'health': 'health', 'logistics': 'supply', 'energy': 'trades', 'oil': 'maintenance', 'datacenter': 'trades', 'electrical': 'production', 'cars': 'production', 'machines': 'maintenance', 'metals': 'production', 'food': 'production', 'pharma': 'quality', 'devices': 'quality', 'retail': 'supply', 'defense': 'quality', 'chips': 'production', 'finance': 'people', 'software': 'people', 'services': 'ai-literacy', 'build': 'planning'}
def needed(sector, help_): return list(dict.fromkeys(_H[help_] + [_S[sector]]))
