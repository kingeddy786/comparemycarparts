#!/usr/bin/env python3
"""Builds /cars/ pages, cars.js and sitemap.xml. Run from the repo root: python3 tools/build_cars.py"""
import html,json,os,datetime
import re as _re,glob as _gl,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
E=html.escape; TODAY=datetime.date.today().isoformat(); B='https://comparemycarparts.com'
PR="VW Group cars of the same year can have different brake sizes. A sticker in the service book or boot lists PR codes (such as 1LJ or 1ZE), and sellers use those codes to tell the sizes apart."
EPB="Cars with an electric parking brake need the rear calipers put into service mode before the pads are changed. If you don't have the tool for that, leave rear brakes to a garage."
WET="The 1.0 EcoBoost has a timing belt that runs in oil on many versions, so the exact oil grade matters. Check the handbook before you buy oil or a filter."
PT="The 1.2 PureTech petrol has a timing belt that runs in oil on many versions, so use the exact oil grade in the handbook."
SENS="BMW pads often use a separate wear sensor. Many pad sets don't include one, so check the listing and buy it at the same time if yours is worn."
C=[
('ford','Ford','Fiesta',2003,2023,[('2002–2008','Mk6'),('2008–2017','Mk7'),('2017–2023','Mk8')],["The 2008 and 2017 changeovers catch people out. A 2017 car can be either shape, so match by photo as well as year.",WET,"Fast versions such as the ST have bigger brakes than a standard Fiesta. Standard pads won't suit them."]),
('ford','Ford','Focus',2003,2024,[('1998–2004','Mk1'),('2004–2011','Mk2'),('2011–2018','Mk3'),('2018 on','Mk4')],["2011 and 2018 cars can be either the older or newer shape. Check the photo and part number.","Petrol and diesel versions take different oil filters and clutch kits, even in the same year.",WET]),
('vauxhall','Vauxhall','Corsa',2003,2024,[('2000–2006','Corsa C'),('2006–2014','Corsa D'),('2014–2019','Corsa E'),('2019 on','Corsa F')],["The Corsa F shares its parts with the Peugeot 208, not the older Corsas. Parts for a D or E won't usually fit it.","Clutch kits vary by engine and gearbox. Have your engine size ready, and compare the old part number if you can.","Later cars with the 1.2 turbo petrol often have a timing belt that runs in oil, so use the oil grade in the handbook."]),
('vauxhall','Vauxhall','Astra',2004,2024,[('2004–2009','Astra H'),('2009–2015','Astra J'),('2015–2021','Astra K'),('2021 on','Astra L')],["Brake discs come in several sizes, and some older Astras have 4 wheel studs while others have 5. Count yours before ordering discs.","Astra J estates and vans carried on after the hatchback changed, so go by shape as well as year.",EPB]),
('volkswagen','Volkswagen','Golf',2004,2024,[('2004–2008','Mk5'),('2009–2012','Mk6'),('2013–2020','Mk7'),('2020 on','Mk8')],[PR,"GTI, GTD and R models have larger brakes than a standard Golf.",EPB]),
('volkswagen','Volkswagen','Polo',2003,2024,[('2002–2009','9N'),('2009–2017','6R and 6C'),('2017 on','AW')],["Sellers often write the shape code (9N, 6R, 6C or AW) in the title. It's the quickest way to rule out the wrong Polo.",PR,"Some Polos have rear drums and others have rear discs. Look through the wheel before ordering rear pads."]),
('bmw','BMW','1 Series',2004,2024,[('2004–2011','E81, E82, E87 and E88'),('2011–2019','F20 and F21'),('2019–2024','F40')],["The F40 from 2019 is front-wheel drive and shares little with the older shapes.",SENS,"Cars with M Sport brakes need different pads and discs. Coloured calipers are a clue."]),
('bmw','BMW','3 Series',2005,2024,[('2005–2012','E90, E91, E92 and E93'),('2012–2019','F30, F31 and F34'),('2019 on','G20 and G21')],["Match the chassis code (such as F30) as well as the year. It's the clearest way to tell the shapes apart.",SENS,"An M Sport badge doesn't always mean M Sport brakes. Check the calipers, or ask a dealer to look up the VIN."]),
('bmw','BMW','X5',2004,2024,[('2000–2006','E53'),('2007–2013','E70'),('2013–2018','F15'),('2018 on','G05')],["Four shapes are all sold simply as “X5”, so a listing with no chassis code needs a second look.","X5s of the same year can have standard or M Sport brakes, and the pads are different.",SENS]),
('audi','Audi','A3',2004,2024,[('2003–2012','8P'),('2012–2020','8V'),('2020 on','8Y')],[PR,"The A3 shares many parts with the Golf of the same period, so a part listed for both is normal.",EPB]),
('audi','Audi','A4',2005,2023,[('2004–2008','B7'),('2008–2015','B8'),('2015–2024','B9')],["The B8 has an electric parking brake. The rear calipers need service mode before the pads are changed.",PR,"S4 and larger-engined cars have bigger brakes than most A4s."]),
('mercedes-benz','Mercedes-Benz','C-Class',2004,2024,[('2000–2007','W203'),('2007–2014','W204'),('2014–2021','W205'),('2021 on','W206')],["Sellers use the W code (such as W205). Estates use S and coupés use C or A with a similar number.","AMG Line cars can have larger, drilled front discs. Measure yours, or check the VIN with a dealer.","Front disc size varies within the same year, so don't order on year alone."]),
('nissan','Nissan','Qashqai',2007,2024,[('2007–2013','J10'),('2014–2021','J11'),('2021 on','J12')],["2013 and 2014 cars can be either J10 or J11. Compare the front lights and grille with a photo of each.",EPB,"The Qashqai+2 is a longer seven-seater, and some rear parts are different."]),
('nissan','Nissan','Juke',2010,2024,[('2010–2019','F15'),('2019 on','F16')],["The Juke changed completely in 2019. Body, light and suspension parts don't swap between the two.","Nismo versions have different brakes and suspension from the standard car.","Petrol and diesel versions take different oil filters and clutch kits."]),
('toyota','Toyota','Yaris',2006,2024,[('2005–2011','XP90'),('2011–2020','XP130'),('2020 on','XP210')],["Hybrid and petrol versions of the same year can use different brakes. Check the listing says which it's for.","The GR Yaris is a separate performance car. Its brakes don't fit a normal Yaris.","The Yaris Cross is a different model, so avoid parts listed only for that."]),
('toyota','Toyota','Prius',2004,2022,[('2004–2009','XW20'),('2009–2015','XW30'),('2016–2022','XW50')],["The Prius slows itself partly with its electric motor, so pads often last longer than on a normal car.","The brake system can pressurise itself without warning. Brake work should be done by someone trained on hybrids.","The seven-seat Prius+ has some different parts from the hatchback."],'auto'),
('honda','Honda','Civic',2006,2023,[('2006–2011','8th generation'),('2012–2017','9th generation'),('2017–2022','10th generation'),('2022 on','11th generation')],["Hatchback, Tourer, saloon and Type R versions don't always share parts. Check the body style in the listing.","Type R models have larger brakes than the standard Civic.",EPB]),
('peugeot','Peugeot','208',2012,2024,[('2012–2019','First 208'),('2019 on','Second 208')],["Don't mix up the 208 with the 207 or 2008. Many parts look similar, but the fit can differ.",PT,"Some 208s have rear drums. Look through the wheel before ordering rear pads."]),
('renault','Renault','Clio',2006,2024,[('2005–2012','Clio 3'),('2013–2019','Clio 4'),('2019 on','Clio 5')],["Clio 3 production overlapped with newer cars, so check the shape as well as the year.","On many Clios with rear discs, the disc comes with the wheel bearing built in. Check what's included before you order.","Renault Sport models have their own brakes and suspension."]),
('kia','Kia','Sportage',2005,2024,[('2004–2010','Second generation'),('2010–2016','Third generation'),('2016–2021','Fourth generation'),('2022 on','Fifth generation')],["Two-wheel-drive and four-wheel-drive versions can need different suspension and clutch parts.",EPB,"Petrol and diesel versions take different filters. Check the engine as well as the year."]),
('skoda','Skoda','Octavia',2004,2024,[('2004–2013','Mk2'),('2013–2020','Mk3'),('2020 on','Mk4')],[PR,"The vRS has larger brakes than most Octavias.","Many parts are shared with the VW Golf, so a listing that names both can still be right."]),
]
PARTS=['Front Brake Pads','Rear Brake Pads','Front Brake Discs','Oil Filter','Air Filter','Cabin Filter','Spark Plugs','Clutch Kit','Front Shock Absorber','Front Coil Spring','Wheel Bearing','Wiper Blades']
# One page per car and part: (car page, part, year shown first, page heading, intro, what to check, one question, its answer)
# Every page needs its own useful text. Don't add one by swapping the car name.
PP=[
('ford-fiesta','Front Brake Pads',2015,'Ford Fiesta front brake pads',"Three shapes of Fiesta are sold under the same name, and pads for one often won't fit the next. Choose your year to see today's prices.",
 ["Look at your old pads before you order: compare the outline, the position of the metal ears and whether there is a wear wire.","Fiesta ST pads are for bigger brakes. Skip them unless your car is an ST.","For a 2008 or 2017 car, check which shape you have first. Those are the changeover years."],
 "Do I need new discs as well?","Not always. Discs need replacing if they are below the minimum thickness stamped on them, cracked or badly scored. If you do fit new discs, fit new pads with them."),
('ford-fiesta','Oil Filter',2015,'Ford Fiesta oil filter',"The right oil filter for a Fiesta depends on the engine, not just the year. The 1.0 EcoBoost, the 1.25 and 1.4 petrols and the diesels don't all use the same one.",
 ["Find your engine first. It's on your V5C logbook as the cylinder capacity: 1242cc is the engine Ford calls the 1.25.","Diesel Fiestas usually take a paper insert, while the petrols usually take a metal screw-on can. A photo rules out the wrong type quickly.","Match the number printed on your old filter to the one in the listing."],
 "Which oil do I need with it?","Use the exact grade and Ford specification in your handbook. It matters most on the 1.0 EcoBoost, because many versions have a timing belt that runs in the oil."),
('vauxhall-corsa','Front Brake Pads',2012,'Vauxhall Corsa front brake pads',"The Corsa D and E look alike to a parts search, but the Corsa F from 2019 is a different car underneath. Choose your year to compare pads listed for it.",
 ["The Corsa F shares its parts with the Peugeot 208. Pads that name the 208 can be right for it, but not for a Corsa D or E.","VXR and other sporty Corsas can have larger brakes. Measure your disc or match the old pad if you have one.","Check whether your old pads have a wear warning tab or wire, and choose a set with the same."],
 "Should I change both sides?","Yes. Always change front pads on both sides together, so the car brakes evenly. Pads are sold as a set for the whole axle."),
('vauxhall-corsa','Clutch Kit',2012,'Vauxhall Corsa clutch kit',"Clutch kits for the Corsa vary by engine and gearbox, so two cars of the same year can need different ones. Compare prices here, then match the details before you buy.",
 ["Have your engine code ready as well as the size. Sellers often list clutches by code, and it's on the engine or available from a dealer.","Compare the plate diameter and the number of splines with the listing if your old clutch is already out.","Check what's in the box. A 3-piece kit normally has the cover, plate and release bearing, and a 2-piece kit leaves the bearing out."],
 "Is the clutch part the main cost?","Usually not. The gearbox has to come out, so labour is often the bigger part of the bill. Ask the garage whether they will fit a kit you supply before you order one."),
('ford-focus','Clutch Kit',2014,'Ford Focus clutch kit',"The Focus has come with many engines and several gearboxes, so the clutch needs more checking than most parts. Choose your year to see what's on sale now.",
 ["Know whether yours is 5-speed or 6-speed. The clutch can differ even with the same engine.","Many diesels and some petrols have a dual mass flywheel. Ask the garage to check it while the gearbox is out, before you order only a clutch.","If the listing mentions a CSC, that's the hydraulic release bearing. Check whether it's included or sold separately."],
 "What about an automatic Focus?","Most kits here are for manual cars. PowerShift automatics have a different twin-clutch unit that needs specialist tools, so speak to a gearbox specialist."),
('ford-focus','Front Brake Discs',2014,'Ford Focus front brake discs',"Focus front discs come in more than one diameter, even in the same year. Measure yours, or read the size off the old disc, then compare prices below.",
 ["Measure straight across the disc in millimetres. The diameter in the listing must match yours exactly.","Check whether the price is for one disc or a pair. Discs should be changed in pairs.","ST and RS models have larger discs than a standard Focus."],
 "Can I keep my old pads?","It's better not to. Old pads have worn to the shape of the old discs, so fit new pads with new discs."),
('volkswagen-golf','Front Brake Pads',2015,'VW Golf front brake pads',"Golfs of the same year can leave the factory with different front brakes. The PR code on your car tells you which, and most good listings mention it.",
 ["Find the PR code sticker in the service book or boot. Front brake codes start with 1L or 1Z, such as 1ZE or 1LJ.","GTI, GTD and R models use bigger pads than most other Golfs.","Check for a wear sensor wire on your old pads. Some Golfs have one and some don't."],
 "Will pads for an Audi A3 or Skoda Octavia fit?","They can. These cars share many parts, so one pad set is often listed for all three. Go by the PR code and part number, not the badge."),
('nissan-qashqai','Front Brake Pads',2016,'Nissan Qashqai front brake pads',"The Qashqai changed shape around the end of 2013 and again in 2021. Choose your year to compare pads, and take care with 2013 and 2014 cars.",
 ["A 2013 or 2014 Qashqai can be the older J10 or the newer J11. Compare the front lights and grille with photos of each before ordering.","Check that the set comes with fitting clips if yours are rusty. Some sets include them and some don't.","These are front pads. Rear pads are a different job on cars with an electric parking brake."],
 "Do they fit the Qashqai+2?","Don't assume so. The +2 is a longer seven-seater, so choose a listing that names it, or ask the seller to check your reg."),
('vauxhall-astra','Front Brake Discs',2013,'Vauxhall Astra front brake discs',"Astra front discs vary in size and in the number of wheel studs, so the year alone isn't enough. Count and measure yours, then compare prices below.",
 ["Count your wheel studs. Some older Astras have 4 and others have 5, and the discs don't swap.","Measure the diameter in millimetres and match it to the listing. More powerful Astras often have larger discs.","A 2009 or 2015 Astra can be either the older or newer shape, so check which one you have first."],
 "Do new discs need cleaning before they go on?","Many come with a thin film of oil to stop them rusting in the box, and that has to come off with brake cleaner first. Some coated discs can go straight on, so follow the maker's instructions."),
('bmw-3-series','Front Brake Pads',2015,'BMW 3 Series front brake pads',"Year alone won't get you the right pads for a 3 Series. You also need the chassis code, such as F30, and to know whether the car has M Sport brakes.",
 ["Match the chassis code. A 2012 car can be the older E90 family or the newer F30 family.","Look at the calipers. Painted ones, often blue, usually mean M Sport brakes, which take different pads.","Check if a wear sensor is included. Many sets leave it out, and a worn one should be replaced with the pads."],
 "How can I be certain before I order?","Give the seller your reg or the last seven characters of your VIN and ask them to confirm the pads. A BMW dealer can also look up the part number from the VIN."),
]
CSS=""":root{--bl:#003DA6;--ye:#FFD100;--dk:#0A1A3A;--gr:#1B7A3D}*{box-sizing:border-box;margin:0}body{font-family:'Nunito Sans',Arial,sans-serif;color:var(--dk);background:#F4F7FF;line-height:1.55;font-size:17px}
a{color:var(--bl)}h1,h2,h3,.logo,button,select,.btn{font-family:Nunito,Arial,sans-serif}.top{background:var(--bl);padding:16px 18px}.logo{color:#fff;font-weight:900;font-size:1.3rem;text-decoration:none}.logo span{color:var(--ye)}
main{max-width:860px;margin:0 auto;padding:20px 16px 48px}.crumb{font-size:.88rem;margin-bottom:14px}h1{font-size:1.75rem;font-weight:900;line-height:1.15;margin-bottom:10px}h2{font-size:1.25rem;font-weight:900;margin:32px 0 10px}p{margin-bottom:12px;max-width:68ch}
.find{background:#fff;border:1.5px solid #C8D6F0;border-radius:12px;padding:16px;margin:18px 0}.find label{font-weight:800;display:block;margin-bottom:6px}select{width:100%;font-size:17px;font-weight:700;padding:12px;border:2px solid #C8D6F0;border-radius:10px;background:#fff;color:var(--dk);margin-bottom:14px}
.parts{display:flex;flex-wrap:wrap;gap:8px}.parts button{font-size:.95rem;font-weight:800;padding:10px 13px;border:2px solid var(--bl);background:#fff;color:var(--bl);border-radius:10px;cursor:pointer}.parts button.on{background:var(--bl);color:#fff}
.row{display:grid;grid-template-columns:84px 1fr;gap:12px;background:#fff;border:1px solid #D9E3F6;border-radius:12px;padding:12px;margin-bottom:10px}.row img{width:84px;height:84px;object-fit:contain;cursor:zoom-in}.row .t{font-weight:700;font-size:.95rem;line-height:1.3;overflow-wrap:anywhere}.row .f{color:var(--gr);font-weight:800;font-size:.86rem;margin:4px 0}.row .s{font-size:.82rem;color:#4A5876}.row .w{color:#8A4B00;font-weight:700;font-size:.84rem;margin:4px 0}.row .gs{display:flex;align-items:center;gap:8px}.row img.glogo{width:34px;height:34px;border-radius:4px;cursor:default}.buy{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px}.price{font-family:Nunito,Arial;font-weight:900;font-size:1.25rem}
.btn{display:inline-block;white-space:nowrap;background:var(--bl);color:#fff;font-weight:900;text-decoration:none;padding:10px 18px;border-radius:9px}.note{background:#FFF8E6;border-radius:10px;padding:11px 13px;margin-bottom:10px;font-size:.93rem}
table{border-collapse:collapse;width:100%;background:#fff;border-radius:10px;overflow:hidden}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #E3EAF8}th{background:var(--bl);color:#fff}ul{padding-left:20px}li{margin-bottom:9px;max-width:66ch}.cars{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:9px}.cars li{margin:0}.cars a{display:block;background:#fff;border:1.5px solid #C8D6F0;border-radius:10px;padding:12px;font-weight:800;text-decoration:none}
footer{background:var(--dk);color:#C4CFE8;padding:26px 18px;font-size:.88rem}footer div{max-width:860px;margin:0 auto}footer a{color:#fff}.picbox{position:fixed;inset:0;z-index:9;background:rgba(0,10,40,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px}.picbox img{max-width:100%;max-height:75vh;background:#fff;border-radius:8px}.picbox p{color:#fff;text-align:center;margin-top:14px}"""
def slug(c): return (c[0]+'-'+c[2]).lower().replace(' ','-')
def page(title,desc,path,body,ld):
    return f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>{E(title)}</title><meta name="description" content="{E(desc)}"/><link rel="canonical" href="{B}{path}"/>
<meta property="og:title" content="{E(title)}"/><meta property="og:description" content="{E(desc)}"/><meta property="og:url" content="{B}{path}"/><meta property="og:image" content="{B}/icon-512.png"/>
<link rel="apple-touch-icon" href="/icon-192.png"/><link rel="icon" href="/icon-192.png"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Nunito+Sans:wght@400;700&display=swap" rel="stylesheet"/><link rel="stylesheet" href="/cars/cars.css"/>
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script></head><body>
<div class="top"><a class="logo" href="/">Compare<span>MyCarParts.com</span></a></div>
<main>{body}</main>
<footer><div><p>CompareMyCarParts.com is a trading name of COMPAREMYCARPARTS LTD, company no. 17181274. We don't sell parts. We earn a commission if you buy through our links, at no extra cost to you.</p><p><a href="/">Search by reg</a> · <a href="/cars/">Parts by car</a> · <a href="/guides/">Guides</a> · <a href="/contact.html">Contact</a> · <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a></p></div></footer><!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "7d1b8e3e13f94aa7beca41dcca063d63"}}'></script><!-- End Cloudflare Web Analytics --></body></html>
"""
# Remember every page as it was, so the sitemap only gives a new date to pages that really changed
PAGES=lambda:['index.html','contact.html','privacy.html','terms.html']+_gl.glob('cars/**/index.html',recursive=True)+_gl.glob('guides/**/index.html',recursive=True)
def bare(f): return _re.sub(r'\?v=[0-9a-f]{10}|data-checked="[^"]*"|checked \d+ \w+ \d{4}','',open(f,encoding='utf8').read())
import subprocess
def was(f):
    r=subprocess.run(['git','show','HEAD:'+f],capture_output=True); return _re.sub(r'\?v=[0-9a-f]{10}|data-checked="[^"]*"|checked \d+ \w+ \d{4}','',r.stdout.decode('utf8')) if r.returncode==0 else None
OLDMAP=dict(_re.findall(r'<loc>'+_re.escape(B)+r'([^<]*)</loc><lastmod>([^<]*)',open('sitemap.xml').read())) if os.path.exists('sitemap.xml') else {}
def lastmod(u):
    f=(u.strip('/')+'/index.html').lstrip('/') if u.endswith('/') else u.strip('/')
    return OLDMAP[u] if u in OLDMAP and was(f)==bare(f) else TODAY
# Price tables. tools/refresh_prices.py updates tools/prices.json every morning
from part_numbers import clean
NUMS=clean(); PRICES=json.load(open('tools/prices.json')) if os.path.exists('tools/prices.json') else {'checked':'','items':{}}
SAFE={'Front Brake Pads':"These are listed for each shape, but one shape can come with different brakes. Match the number and outline of your old pads, or ask the shop to check your reg, before you buy.",
'Front Brake Discs':"These are listed for each shape, but one shape can come with different sizes. Measure your old disc, or ask the shop to check your reg, before you buy.",
'Oil Filter':"These are listed for each shape, but the right one depends on your engine. Match the number on your old filter, or ask the shop to check your reg, before you buy.",
'Clutch Kit':"These are listed for each shape, but the right one depends on your engine and gearbox. Ask the shop to check your reg before you buy."}
def brand(b): return b if b.lower() in ('ebc','ntn','skf') else b if len(b)<4 and b.lower()!='luk' else {'luk':'LuK','don':'DON','mann':'MANN','sachs':'Sachs','febi':'Febi','blueprint':'Blue Print'}.get(b.lower(),b.title())
def extra(n,part):
    if part=='Front Brake Discs':
        m=_re.search(r'(\d{3})mm',n); return m[1]+'mm' if m else ''
    if part=='Clutch Kit':
        m=_re.search(r'(\d) ?piece',n,_re.I); return m[1]+' piece kit' if m else ''
    return ''
def pack(n,part):  # discs are sold singly or in pairs, so say which beside each price
    if part!='Front Brake Discs': return ''
    return '<small>'+('for a pair' if _re.search(r'\bpair\b',n,_re.I) else 'for 1 disc' if _re.search(r'\bsingle\b',n,_re.I) else '1 or 2? Check')+'</small>'
def prices(c,part,link=''):
    key=slug(c); rows=NUMS.get((key,part)); name=f"{c[1]} {c[2]}"; low=part.lower().replace('pads','pad').replace('discs','disc'); out='';allp=[]
    if not rows or not PRICES['checked']: return ''
    for (yrs,code),nums in zip(c[5],rows):
        its=[(n,PRICES['items'][n]) for n in nums if n in PRICES['items']]
        its.sort(key=lambda x:min(x[1][s][0] for s in ('GSF','MMW') if s in x[1])); its=its[:5]
        if not its: continue
        def cell(i,s,sn):
            if s not in i: return '<td class="no">–</td>'
            allp.append(i[s][0]); return f'<td><a class="plk" href="{E(i[s][1])}" target="_blank" rel="sponsored noopener" data-s="{sn}" data-p="{E(part)}">£{i[s][0]:.2f}</a>{pack(i[s][2],part)}</td>'
        out+=f'<h3>{E(c[2])} {E(code)} ({E(yrs)})</h3><table class="pt"><tr><th>Part</th><th>GSF</th><th>My Motor World</th></tr>'+''.join(f'<tr><td>{E(brand(i["brand"]))} {E(n)}'+(lambda x:f'<small>{E(x)}</small>' if x else '')(extra(' '.join(i[s][2] for s in ('GSF','MMW') if s in i),part))+'</td>'+cell(i,'GSF','GSF Car Parts')+cell(i,'MMW','My Motor World')+'</tr>' for n,i in its)+'</table>'
    if not out: return ''
    d=datetime.date.fromisoformat(PRICES['checked']); d=f"{d.day} {d.strftime('%B %Y')}"
    return f'<section id="ptab" data-checked="{PRICES["checked"]}"><h2>{E(name)} {E(low)} prices</h2><p>GSF and My Motor World prices, checked {d}. They run from £{min(allp):.2f} to £{max(allp):.2f}. {"Choose" if link else "Change"} your year above to see eBay prices too.</p>{out}<p class="ptn">{SAFE[part]} GSF delivers free over £25. My Motor World adds £3.95 to orders under £45.</p>{link}</section>'
def crumbs(items): return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":B+u} for i,(n,u) in enumerate(items)]}
os.makedirs('cars',exist_ok=True); _x=open('index.html',encoding='utf8').read(); open('cars/cars.css','w',encoding='utf8').write(CSS+_x[_x.index('.paybar{'):_x.index('.payfront{')]+_x[_x.index('.sortbar{padding'):_x.index('.crow:last-child')].replace('.sidebar{padding:10px 10px 0}','.sidebar{padding:0 0 12px}').replace('.shopbar{','.shopbar{border-radius:12px;margin-bottom:12px;').replace('.sortbar{padding:12px 10px 0;}','.sortbar{padding:0 0 4px;}')+".morebtn{border-radius:10px;margin-bottom:10px}h3{font-size:1.02rem;font-weight:900;margin:18px 0 8px}.pt th:not(:first-child),.pt td:not(:first-child){text-align:center;width:29%}.pt td{font-weight:700}.pt small{display:block;font-weight:400;color:#4A5876}.pt .no{color:#6A7590}.plk{display:inline-block;font-family:Nunito,Arial,sans-serif;font-weight:900;color:#fff;background:var(--bl);border-radius:8px;padding:9px 11px;text-decoration:none}.ptn{margin-top:12px;font-size:.93rem}.allp{margin-top:14px}.allp summary{font-family:Nunito,Arial,sans-serif;font-weight:900;color:var(--bl);cursor:pointer;padding:10px 0}.allp h3{font-size:1rem;font-weight:900;margin:16px 0 8px}.pf{margin-top:16px}.pf label{display:block;font-weight:800;margin-bottom:6px}.regl{font-weight:800}.pf div{display:flex;gap:8px}.pf input{flex:1;min-width:0;font-size:17px;padding:12px;border:2px solid #C8D6F0;border-radius:10px;color:var(--dk)}.pf button{font-size:1rem;font-weight:900;padding:12px 18px;border:0;border-radius:10px;background:var(--ye);color:var(--dk);cursor:pointer}\n")
names=[(f"{c[1]} {c[2]}",f"/cars/{slug(c)}/") for c in C]
for c in C:
    name=f"{c[1]} {c[2]}"; path=f"/cars/{slug(c)}/"; auto=len(c)>7
    parts=[p for p in PARTS if not(auto and p=='Clutch Kit')]
    yrs=''.join(f'<option>{y}</option>' for y in range(c[4],c[3]-1,-1))
    shapes=''.join(f'<tr><td>{E(a)}</td><td>{E(b)}</td></tr>' for a,b in c[5])
    notes=''.join(f'<li>{E(n)}</li>' for n in c[6])
    same=[n for n in names if n[0].startswith(c[1]+' ') and n[1]!=path]; i=names.index((name,path)); rest=[n for n in names[i+1:]+names[:i] if n not in same and n[1]!=path]
    others=''.join(f'<li><a href="{u}">{E(n)} parts</a></li>' for n,u in (same+rest)[:6])
    codes=', '.join(b for _,b in c[5][:-1])+' and '+c[5][-1][1]
    body=f"""<div class="crumb"><a href="/">Home</a> › <a href="/cars/">Parts by car</a> › {E(name)}</div>
<h1>{E(name)} parts: compare prices</h1>
<p>Pick your year and the part you need to compare prices from eBay, GSF Car Parts, My Motor World and Demon Tweeks. We show each shop that has a match for your {E(name)}, and you can check Amazon from the same page. No reg needed.</p>
<div class="find" id="find" data-make="{E(c[1])}" data-model="{E(c[2])}"><label for="yr">What year is your {E(c[2])}?</label><select id="yr"><option value="">Choose a year</option>{yrs}</select>
<label id="pl">Which part do you need?</label><div class="parts" role="group" aria-labelledby="pl">{''.join(f'<button type="button">{E(p)}</button>' for p in parts)}</div>
<details class="allp"><summary>See all parts</summary><div id="allParts"></div></details>
<form id="pf" class="pf"><label for="pq">Or type a part name or part number</label><div><input id="pq" type="text" placeholder="e.g. Alternator or BBP1864" autocomplete="off"/><button type="submit">Search</button></div></form></div>
<div id="out" aria-live="polite"></div>
<p>Know your reg? <a href="/">Search by reg</a> instead, and we'll check the engine too.</p>
{prices(c,'Front Brake Pads',' ')}
<h2>Which {E(name)} have I got?</h2><p>The {E(c[2])} has come in {len(c[5])} shapes in the years covered here: {E(codes)}. Parts for one often won't fit another. Dates are approximate, and cars from a changeover year can be either shape.</p>
<table><tr><th>Years (approx.)</th><th>Shape</th></tr>{shapes}</table>
<h2>Before you buy {E(name)} parts</h2><ul>{notes}<li>Always match the part number on your old part, or ask the seller to check your reg before you order.</li></ul>
{'<h2>Popular '+E(name)+' parts</h2><ul class="cars">'+''.join(f'<li><a href="/cars/{q[0]}/{q[1].lower().replace(" ","-")}/">{E(q[1])}</a></li>' for q in PP if q[0]==slug(c))+'</ul>' if any(q[0]==slug(c) for q in PP) else ''}<h2>Parts for other cars</h2><ul class="cars">{others}</ul><script src="/cars/cars.js" defer></script>"""
    os.makedirs('.'+path,exist_ok=True)
    open('.'+path+'index.html','w',encoding='utf8').write(page(f"{name} Parts: Compare Prices by Year",f"Compare live prices on {name} brake pads, discs, filters and more. Choose your year, see parts listed for your car, and check which shape you have.",path,body,crumbs([('Home','/'),('Parts by car','/cars/'),(name,path)])))
import sys; sys.path.insert(0,'tools')
from guides import GUIDES
ppurl=lambda q:f"/cars/{q[0]}/{q[1].lower().replace(' ','-')}/"
for q in PP:
    key,part,yr0,h,intro,checks,ques,ans=q; c=next(x for x in C if slug(x)==key); name=f"{c[1]} {c[2]}"; path=ppurl(q); low=part.lower()
    yrs=''.join(f'<option{" selected" if y==yr0 else ""}>{y}</option>' for y in range(c[4],c[3]-1,-1))
    shapes=''.join(f'<tr><td>{E(a)}</td><td>{E(b)}</td></tr>' for a,b in c[5])
    sib=[(x[3],ppurl(x)) for x in PP if x[0]==key and x is not q]; oth=[(x[3],ppurl(x)) for x in PP if x[0]!=key and x[1]==part]
    links=''.join(f'<li><a href="{u}">{E(n)}</a></li>' for n,u in [(f'All {name} parts',f'/cars/{key}/')]+sib+oth[:4]+[(g[1],f'/guides/{g[0]}/') for g in GUIDES if g[4]==part])
    ld=[crumbs([('Home','/'),('Parts by car','/cars/'),(name,f'/cars/{key}/'),(part,path)])]
    body=f"""<div class="crumb"><a href="/">Home</a> › <a href="/cars/">Parts by car</a> › <a href="/cars/{key}/">{E(name)}</a> › {E(part)}</div>
<h1>{E(h)}: compare prices</h1><p>{E(intro)}</p>
<div class="find" id="find" data-make="{E(c[1])}" data-model="{E(c[2])}" data-part="{E(part)}"><label for="yr">What year is your {E(c[2])}?</label><select id="yr"><option value="">Choose a year</option>{yrs}</select>
<a class="regl" href="/?part={part.replace(' ','%20')}">Know your reg? Search with it instead</a></div>
<div id="out" aria-live="polite"></div>
{prices(c,part)}
<h2>Check these before you buy</h2><ul>{''.join(f'<li>{E(x)}</li>' for x in checks)}</ul>
<h2>{E(ques)}</h2><p>{E(ans)}</p>
<h2>Which {E(name)} have I got?</h2><table><tr><th>Years (approx.)</th><th>Shape</th></tr>{shapes}</table>
<h2>More parts</h2><ul class="cars">{links}</ul>
<form id="pf" class="pf"><label for="pq">Looking for something else for your {E(c[2])}?</label><div><input id="pq" type="text" placeholder="Part name or number" autocomplete="off"/><button type="submit">Search</button></div></form><script src="/cars/cars.js" defer></script>"""
    os.makedirs('.'+path,exist_ok=True)
    open('.'+path+'index.html','w',encoding='utf8').write(page(f"{h}: Compare UK Prices",f"Compare {name} {low} prices from eBay, GSF, My Motor World and Demon Tweeks. Choose your year and see what to check first." if part.endswith('s') else f"Compare {name} {low} prices from eBay, GSF, My Motor World and Demon Tweeks. Choose your year and see what to check first.",path,body,ld[0]))
body='<div class="crumb"><a href="/">Home</a> › Parts by car</div><h1>Compare car parts by car</h1><p>Choose your car, then your year and part, to compare prices from eBay, GSF Car Parts, My Motor World and Demon Tweeks. No reg needed.</p><ul class="cars">'+''.join(f'<li><a href="{u}">{E(n)}</a></li>' for n,u in sorted(names))+'</ul><h2>Car not listed?</h2><p><a href="/">Search with your reg</a>. That works for most UK cars.</p>'
open('cars/index.html','w',encoding='utf8').write(page('Car Parts by Car: Compare UK Prices','Choose your car to compare live prices on brakes, filters, clutches and more. No reg needed.','/cars/',body,crumbs([('Home','/'),('Parts by car','/cars/')])))
# Help pages
for g in GUIDES:
    gs,gt,gd,gl,gp,gb,gk,gx=g; path=f'/guides/{gs}/'; q=gp.replace(' ','%20')
    ctab=f'<div class="find"><label>Know what you need?</label><p>Put in your reg and we\'ll show prices for your car.</p><a class="btn" href="/?part={q}">{E(gb)}</a></div>'
    more=''.join(f'<li><a href="/cars/{u}/">{E(n)}</a></li>' for u,n in gk)+''.join(f'<li><a href="/guides/{x[0]}/">{E(x[1])}</a></li>' for x in GUIDES if x is not g)
    body=f'<div class="crumb"><a href="/">Home</a> › <a href="/guides/">Guides</a> › {E(gt)}</div><h1>{E(gt)}</h1>{gx}{ctab}<h2>Read next</h2><ul class="cars">{more}</ul>'
    os.makedirs('.'+path,exist_ok=True)
    ld={"@context":"https://schema.org","@graph":[{k:v for k,v in crumbs([('Home','/'),('Guides','/guides/'),(gt,path)]).items() if k!='@context'},{"@type":"Article","headline":gt,"description":gd,"mainEntityOfPage":B+path,"publisher":{"@type":"Organization","name":"CompareMyCarParts.com","url":B+"/"},"author":{"@type":"Organization","name":"CompareMyCarParts.com","url":B+"/"}}]}
    open('.'+path+'index.html','w',encoding='utf8').write(page(gt,gd,path,body,ld))
body='<div class="crumb"><a href="/">Home</a> › Guides</div><h1>Car parts guides</h1><p>Short, plain answers to help you order the right part first time.</p>'+''.join(f'<h2><a href="/guides/{g[0]}/">{E(g[1])}</a></h2><p>{E(g[3])}</p>' for g in GUIDES)
os.makedirs('guides',exist_ok=True); open('guides/index.html','w',encoding='utf8').write(page('Car Parts Guides in Plain English','Short, plain answers on brake discs, clutch kits, wheel bearings and more, so you order the right part first time.','/guides/',body,crumbs([('Home','/'),('Guides','/guides/')])))
# shared fitment rules are copied from index.html so both searches always agree
s=open('index.html',encoding='utf8').read()
def cut(a,b): i=s.index(a); return s[i:s.index(b,i)]
import re
gsf_logo=re.search(r"'GSF Car Parts': '<img alt=\"GSF Car Parts\" src=\"(data:image/png;base64,[A-Za-z0-9+/=]+)\"/>'",s).group(1)
js="// Built by tools/build_cars.py. Fitment rules come from index.html: edit them there, then rebuild.\n(function(){\nvar WORKER_URL='https://cmcp-ebay.idris-b19.workers.dev';\nvar FEEDS_URL='https://cmcp-feeds.idris-b19.workers.dev';\nvar GSF_LOGO='"+gsf_logo+"';\n"+cut('// === TYRES ===','async function fetchResults')+cut('var CATALOG = [','// The front page section photos')+cut('var WRONG_NOUNS','function showResults(v,part,data){')+cut('var AFF =','var vehicle')+cut('var LOGOS = {','var SUP_INFO')+cut('var ALL_SUPS','];')+'];\n'+cut('var PRESTIGE_MAKES','function gsfNearTop(').split('// One result from each shop first')[0]+cut('function shopGroups(','// The reg lookup puts')+r"""
var sortMode='best',side='',redraw=null,typed='';
window.setSide=function(k){side=k;if(redraw)redraw();var on=document.querySelector('.sideb.on');if(on)on.focus({preventScroll:true});};
window.setSort=function(m){sortMode=m;if(redraw)redraw();var on=document.querySelector('.sortt.on');if(on)on.focus({preventScroll:true});};
var ap=document.getElementById('allParts');
if(ap)ap.innerHTML=CATALOG.map(function(c){return '<h3>'+c.t+'</h3><div class="parts">'+c.g.map(function(g){return g[1].map(function(n){return '<button type="button">'+n+'</button>';}).join('');}).join('')+'</div>';}).join('');
var box=document.getElementById('find'),yr=document.getElementById('yr'),out=document.getElementById('out'),btns=[].slice.call(box.querySelectorAll('.parts button')),pf=document.getElementById('pf'),pq=document.getElementById('pq'),part='',run=0;
var make=box.dataset.make,model=box.dataset.model;
if(box.dataset.part)part=box.dataset.part; // car and part pages
function note(t){out.innerHTML='<p class="note">'+t+'</p>';}
function goTo(id){var e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});}
function theCar(){return {year:yr.value,make:make,model:model,raw:{}};} // the matching rules ask which car this is
function trackClick(s,p){try{fetch(WORKER_URL+'/track-click?supplier='+encodeURIComponent(s)+'&part='+encodeURIComponent(p)+'&vehicle='+encodeURIComponent(yr.value+' '+make+' '+model),{keepalive:true});}catch(x){}}
window.goTo=goTo;window.trackClick=trackClick;window.toggleMore=toggleMore;
async function go(){
  if(!part)return;
  var byNumber=detectSearchType(part)==='partnumber';
  if(isTyreSearch(part)){
    var size=tyreSizes(part)[0];
    note('<strong>Tyres go by size, not by car.</strong> The size is on the side of your tyre, like 205/55 R16. <a href="/?part='+encodeURIComponent(size?part:'Tyres')+'">Search tyres by size</a>.');return;
  }
  if(!byNumber&&!yr.value){note('Choose your year first, so we can check the fit.');yr.focus();return;}
  sortMode='best';side='';redraw=null;
  var me=++run,v={make:make,model:model,year:yr.value,raw:{}},name=(v.year+' '+make+' '+model).trim();
  if(byNumber)v={make:'',model:'',year:'',raw:{}};
  note(byNumber?'Looking up part number '+esc(part)+'…':'Checking live prices for your '+esc(name)+'…');
  try{
    var d=await askEbay(WORKER_URL+'/ebay?part='+encodeURIComponent(byNumber?part.split(' ').join(''):askFor(part))+'&vehicle='+encodeURIComponent(byNumber||skipCar(part)?'':name)+'&type='+(byNumber?'partnumber':'name')+(hasBits(part)?'&more=1':'')+(byNumber||isUniversalPart(part)?'':'&top=1&brands='+encodeURIComponent(gsfBrands(part)[0]+'|'+gsfBrands(part).slice(1).join(', '))),part);if(me!==run)return;
    var numberSeen=byNumber&&(d.items||[]).some(function(x){return !x.isUsed&&titleHasNumber(x.title,part);});
    var rows=(d.items||[]).filter(function(x){if(byNumber)return !x.isUsed&&(titleHasNumber(x.title,part)||!numberSeen)&&/^https:\/\/www\.ebay\./.test(x.url);if(x.isUsed||(x.fit!=='exact'&&!skipCar(part))||!(isRelevantResult(x.title,part)||isNamedKit(x.title,part,v,x.fit)))return false;x._f=fitOf(x.title,part,v,x.fit);return (x._f.level==='match'||(skipCar(part)&&x._f.level!=='wrong'))&&/^https:\/\/www\.ebay\./.test(x.url);});
    rows.sort(function(a,b){return a.totalPrice-b.totalPrice;});
    // GSF: same maker and part number as an eBay listing for this car (rules shared with index.html)
    var gsf=await fetchTrade(part,v,(d.items||[]).concat((d.fitTitles||[]).map(function(t){return {title:t,fit:'exact'};})));if(me!==run)return;
    if(gsf.length){
      rows=rows.concat(gsf).sort(function(a,b){return a.totalPrice-b.totalPrice;});
      rows=rows.filter(function(x){return !x.kitPart;}).concat(gsf.filter(function(x){return x.kitPart&&!x.kitMore;}),gsf.filter(function(x){return x.kitMore;})); // full kits first, then single filters
      var rk=rows.filter(function(x){return x.gsfRank!==undefined&&!x.kitPart;}).sort(function(a,b){return a.gsfRank-b.gsfRank;});
      rows=rows.map(function(x){return x.gsfRank!==undefined&&!x.kitPart?rk.shift():x;});
    }
    redraw=function(){
    var cards=rows.map(function(x){return {fit:'match',fitText:x._f&&x._f.text,fitYears:!!(isTrade(x)?x.gsfYears:x._f&&x._f.years),gsfRank:x.gsfRank,isGsf:x.isGsf,isShop:x.isShop,sup:{n:x.isGsf?GSF_NAME:x.isShop?x.supplier:'eBay'},isLive:true,part:part,price:x.price,totalPrice:x.totalPrice,kitPart:x.kitPart,kitMore:x.kitMore,partTitle:x.title,info:x.info,brand:x.brand,isFeed:x.isFeed,row:x};});
    var sides=sideBar(cards.map(function(c){return c.partTitle;}),side,part);if(sides&&side)cards=cards.filter(function(c){return onSide(c.partTitle,side);});
    markCheap(cards,part);
    var tabs=sides+(sides&&side&&!cards.length?'<p class="note">We couldn\'t find one for the '+side.toLowerCase()+' side. Tap All, or try the shops.</p>':'')+sortTabs(cards,sortMode,part,v),full=cards.filter(function(c){return !c.kitPart;});
    if(byNumber)cards.sort(function(a,b){return isOddNumber(a)-isOddNumber(b)||rowCost(a,part)-rowCost(b,part);}); // copies go last; the rest stay cheapest first
    if(canSort(part))cards=orderRows(full,sortMode,part,v).concat(cards.filter(function(c){return c.kitPart;}));
    ALL_SUPS.forEach(function(q){if(!q.url||(q.prestige&&!isPrestigeMake(make))||q.type==='specialty'||cards.some(function(c){return c.isLive&&c.sup.n===q.n;}))return;cards.push({sup:q,isLive:false,part:part,url:q.url(part,byNumber?'':name)});});
    var groups=shopGroups(cards),bar=shopBar(groups);
    if(!rows.length&&byNumber){note('We couldn\'t find part number '+esc(part)+' on eBay or at GSF, My Motor World or Demon Tweeks. Check the number, or try the shops below.');out.innerHTML+=bar;return;}
    if(!rows.length){note('We couldn\'t find a '+esc(part.toLowerCase())+' listing that clearly matches a '+esc(name)+'. <a href="/?part='+encodeURIComponent(part)+'">Try with your reg</a>, or try the shops below.');out.innerHTML+=bar;return;}
    var h='<h2>'+(byNumber?'Part number '+esc(part):esc(part)+' for a '+esc(name))+'</h2>'+spellNote(typed,part)+tabs+bar;
    if(byNumber)h+='<p class="note"><strong>Part number search.</strong> This isn\'t matched to your car. Check the number on your old part before you buy.</p>';
    if(/\bclutch (plate|disc)s?\b/i.test(part)&&isClutchSetSearch(part))h+='<p class="note">'+CLUTCH_NOTE+'</p>';
    if(!byNumber&&shapeNote(v,part))h+='<p class="note">'+shapeNote(v,part)+'</p>';
    if(isSafetyPart(part))h+='<p class="note"><strong>Safety part.</strong> Check the part number with the seller or a garage before you buy. Cars of the same model can have different brakes or suspension.</p>';
    if(isEnginePart(part))h+='<p class="note"><strong>Check your engine.</strong> These match your year, but not your engine size or fuel. <a href="/?part='+encodeURIComponent(part)+'">Search with your reg</a> to narrow it down.</p>';
    function rowHtml(c){
      var x=c.row,h='';
      if(x.isGsf){h+='<div class="row">'+(/^https:\/\//.test(x.image||'')?'<img loading="lazy" alt="Photo of the part" src="'+esc(x.image)+'">':'<span></span>')+'<div><div class="t">'+esc(x.title)+'</div><div class="f">✓ '+(byNumber?'GSF lists this under part number '+esc(x.gsfNo):(x.kitPart?esc(x.kitPart)+' only, not a full kit. ':'')+'Part '+esc(x.gsfNo)+' is listed on eBay for your '+esc(name))+'</div>'+(isSafetyPart(part)?'<div class="w">'+shapeWarn(part)+'</div>':'')+(unitNote(x.title,part)?'<div class="w">⚠ '+unitNote(x.title,part)+'</div>':'')+(x.gsfTypes>1?'<div class="w">⚠ '+TYPE_NOTE+'</div>':'')+'<div class="s gs"><img class="glogo" alt="GSF Car Parts" src="'+GSF_LOGO+'"> '+(x.inStock?'In stock':'Check stock on their site')+'. Price updated daily</div>'+(canCollect(x)?'<div class="collectnote">'+esc(COLLECT_NOTE)+'</div>':'')+'<div class="buy"><div><div class="price">£'+Number(x.totalPrice).toFixed(2)+'</div><div class="s">'+gsfDelivery(x.totalPrice)+'</div></div><a class="btn" data-s="GSF Car Parts" target="_blank" rel="sponsored noopener" href="'+esc(x.url)+'">Buy at GSF</a></div></div></div>';return h;}
      if(x.isShop){var sh=esc(x.supplier);return '<div class="row">'+(/^https:\/\//.test(x.image||'')?'<img loading="lazy" alt="Photo of the part" src="'+esc(x.image)+'" onerror="this.style.visibility=\'hidden\'">':'<span></span>')+'<div><div class="t">'+esc(x.title)+'</div><div class="f">✓ '+(byNumber?sh+' lists this under part number '+esc(x.gsfNo):'Part '+esc(x.gsfNo)+' is listed on eBay for your '+esc(name))+'</div>'+(isSafetyPart(part)?'<div class="w">'+shapeWarn(part)+'</div>':'')+(unitNote(x.title,part)?'<div class="w">⚠ '+unitNote(x.title,part)+'</div>':'')+(x.gsfTypes>1?'<div class="w">⚠ '+TYPE_NOTE+'</div>':'')+'<div class="s">Sold by '+sh+'. In stock. Price updated daily</div>'+(canCollect(x)?'<div class="collectnote">'+collectNote(x)+'</div>':'')+'<div class="buy"><div><div class="price">£'+Number(x.totalPrice).toFixed(2)+'</div><div class="s">'+(Number(x.deliveryCost)?'including £'+x.deliveryCost+' delivery':'Free delivery')+'</div></div><a class="btn" data-s="'+sh+'" target="_blank" rel="sponsored noopener" href="'+esc(x.url)+'">Buy at '+sh+'</a></div></div></div>';}
      h+='<div class="row">'+(/^https:\/\//.test(x.image||'')?'<img loading="lazy" alt="Photo of the part" src="'+esc(x.image)+'">':'<span></span>')+'<div><div class="t">'+esc(x.title)+'</div>'+(!byNumber&&isServiceKit(part)&&kitOilTypes>1?'<div class="w">⚠ '+KIT_NOTE+'</div>':!byNumber&&x._f&&isDoubtful(x._f.text)?'<div class="w">⚠ '+esc(x._f.text)+'</div>':'<div class="f">'+(byNumber&&!titleHasNumber(x.title,part)?'':'✓ ')+(byNumber?esc(fitOf(x.title,part,v,null).text):'eBay lists this for your '+esc(name))+'</div>')+(c.brandWarn?'<div class="w">⚠ '+esc(c.brandWarn)+'</div>':'')+(c.cheapWarn?'<div class="w">⚠ '+CHEAP_NOTE+'</div>':'')+(infoText(x.info)?'<div class="soldby">'+esc(infoText(x.info))+'</div>':'')+'<div class="s">eBay seller: '+esc(x.seller)+(x.inStock?'. In stock':'')+'</div><div class="buy"><div><div class="price">£'+Number(x.totalPrice).toFixed(2)+'</div><div class="s">'+(x.deliveryCost===undefined?'Check delivery on eBay':'including delivery')+(unitNote(x.title,part)?'. '+unitNote(x.title,part):'')+'</div></div><a class="btn" target="_blank" rel="sponsored noopener" href="'+esc(x.url)+'">Buy on eBay</a></div></div></div>';
      return h;
    }
    groups.forEach(function(g,i){
      if(!g.live)return;
      h+='<div id="shop'+i+'">'+g.first.map(rowHtml).join('')+payBar(g.n);
      if(g.more.length){var m='See '+g.more.length+' more from '+g.n;h+='<button type="button" class="morebtn" aria-expanded="false" data-more="'+esc(m)+' ▾" data-less="Hide extra '+esc(g.n)+' results ▴" onclick="toggleMore(this,\'more'+i+'\')">'+esc(m)+' ▾</button><div id="more'+i+'" hidden>'+g.more.map(rowHtml).join('')+'</div>';}
      h+='</div>';
    });
    out.innerHTML=h;
    };
    redraw();
    fetchInfo(rows,part).then(function(ok){if(ok&&me===run)keepOpen(redraw);});
  }catch(e){if(me===run)note('We couldn\'t load prices just now. Please try again in a minute.');}
}
btns.forEach(function(b){b.addEventListener('click',function(){btns.forEach(function(x){x.classList.remove('on');x.removeAttribute('aria-pressed');});b.classList.add('on');b.setAttribute('aria-pressed','true');part=b.textContent;typed='';go();if(yr.value)out.scrollIntoView({behavior:'smooth',block:'start'});});});
yr.addEventListener('change',go);
pf.addEventListener('submit',function(e){e.preventDefault();var q=pq.value.trim();if(!q){pq.focus();return;}btns.forEach(function(x){x.classList.remove('on');x.removeAttribute('aria-pressed');});part=fixSpelling(q);typed=part.toLowerCase()!==q.toLowerCase()?q:'';pq.blur();go();if(yr.value||detectSearchType(q)==='partnumber')goTo('out');});
out.addEventListener('click',function(e){
  if(e.target.tagName==='IMG'&&!e.target.classList.contains('glogo'))openPic(e.target);
  if(e.target.classList.contains('btn')){try{navigator.sendBeacon?fetch(WORKER_URL+'/track-click?supplier='+encodeURIComponent(e.target.dataset.s||'eBay')+'&part='+encodeURIComponent(part)+'&vehicle='+encodeURIComponent(yr.value+' '+make+' '+model),{keepalive:true}):0;}catch(x){}}
});
// Never show old prices: hide the table if the morning update has stopped for more than 4 days
var pt=document.getElementById('ptab');
if(pt){if(Date.now()-Date.parse(pt.dataset.checked)>4*864e5)pt.hidden=true;
pt.addEventListener('click',function(e){var a=e.target.closest('.plk');if(a){try{fetch(WORKER_URL+'/track-click?supplier='+encodeURIComponent(a.dataset.s)+'&part='+encodeURIComponent(a.dataset.p)+'&vehicle='+encodeURIComponent(make+' '+model),{keepalive:true});}catch(x){}}});}
window._cars={fitOf:fitOf};
if(part&&yr.value)go();
})();
"""
open('cars/cars.js','w',encoding='utf8').write(js)
# Put a fingerprint on the script address so browsers fetch the new copy after every change
import hashlib,glob
ver=hashlib.sha256(js.encode()).hexdigest()[:10]
cver=hashlib.sha256(open('cars/cars.css','rb').read()).hexdigest()[:10]
for f in ['cars/index.html']+glob.glob('cars/*/index.html')+glob.glob('cars/*/*/index.html')+glob.glob('guides/**/index.html',recursive=True):
    h=open(f,encoding='utf8').read(); open(f,'w',encoding='utf8').write(h.replace('src="/cars/cars.js"',f'src="/cars/cars.js?v={ver}"').replace('href="/cars/cars.css"',f'href="/cars/cars.css?v={cver}"'))
urls=[('/','daily','1.0'),('/cars/','weekly','0.8')]+[(u,'weekly','0.7') for _,u in names]+[(ppurl(q),'weekly','0.7') for q in PP]+[('/guides/','weekly','0.6')]+[(f'/guides/{g[0]}/','monthly','0.6') for g in GUIDES]+[('/contact.html','monthly','0.4'),('/privacy.html','yearly','0.2'),('/terms.html','yearly','0.2')]
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{B}{u}</loc><lastmod>{lastmod(u)}</lastmod><changefreq>{f}</changefreq><priority>{p}</priority></url>\n' for u,f,p in urls)+'</urlset>\n')
print(len(C),'car pages,',len(PP),'part pages')
