"""Short help pages at /guides/. Edit the words here, then run tools/build_cars.py"""
# slug, title, search description, one-line summary, part to search, button words, [car+part pages to link], body
GUIDES=[
('which-brake-discs-fit-my-car','How do I know which brake discs fit my car?',
 'How to find the right brake discs: check the size, vented or solid, and the part number. Plus one disc or a pair, and when to replace them.',
 'The four things to check so you order the right discs first time.','Front Brake Discs','Compare front brake disc prices',
 [('ford-focus/front-brake-discs','Ford Focus front brake discs'),('vauxhall-astra/front-brake-discs','Vauxhall Astra front brake discs')],
 """<p>The same model, in the same year, can come with different brake discs. A bigger engine or a sporty trim often means bigger brakes. So your reg is a good start, but the size is what settles it.</p>
<h2>1. Check the diameter</h2>
<p>This is the distance straight across the disc, in millimetres. It must match exactly. A disc that is a few millimetres out will not work with your caliper, even if it bolts on.</p>
<p>You can find the size in three ways:</p>
<ul><li>Read the part number on your old disc and look it up.</li><li>Measure across the old disc once it is off the car.</li><li>Give your reg to the parts shop and ask which size it takes.</li></ul>
<h2>2. Vented or solid?</h2>
<p>Look at the edge of the disc. A <strong>vented</strong> disc is two layers with gaps between them, so air can cool it. A <strong>solid</strong> disc is one piece of metal. Front discs are often vented and rear discs are often solid, but not always. They are different thicknesses, so you can't swap one for the other.</p>
<h2>3. Front or rear?</h2>
<p>Front and rear discs are different parts. Some cars have drums at the back and no rear discs at all. If your car has rear discs, check whether the handbrake works inside them, because those discs have a deeper middle.</p>
<h2>4. Is the price for one disc or two?</h2>
<p>Some shops price discs one at a time and others sell them as a pair. A £40 disc can cost more than a £70 pair. In our results we mark each price "for 1 disc" or "for a pair" when the shop says so, and "1 or 2? Check" when its wording isn't clear.</p>
<h2>When do discs need replacing?</h2>
<p>Every disc has a minimum thickness. It is usually stamped on the disc after the letters <strong>MIN TH</strong>. A garage measures the disc in several places and goes by the thinnest one. At or below that number, the disc must be replaced.</p>
<p>Deep grooves, cracks, or a shake through the pedal or steering wheel when you brake are also reasons to get them checked.</p>
<h2>Do I have to change both sides?</h2>
<p>Yes. Always change discs in pairs, left and right together, even if only one is worn. Fit new pads at the same time, because old pads have worn to the shape of the old discs.</p>
<div class="note"><strong>Brakes are a safety part.</strong> If you aren't sure about the size, or haven't changed discs before, ask a garage to check or fit them.</div>"""),
('what-comes-in-a-clutch-kit','What comes in a clutch kit?',
 'What is in a 2-piece, 3-piece and 4-piece clutch kit, what a CSC and a dual mass flywheel are, and how to pick the right one for your car.',
 '2-piece, 3-piece or with a flywheel: what each one means and which you need.','Clutch Kit','Compare clutch kit prices',
 [('vauxhall-corsa/clutch-kit','Vauxhall Corsa clutch kit'),('ford-focus/clutch-kit','Ford Focus clutch kit')],
 """<p>Two clutch kits for the same car can be £100 or more apart. Usually that's because one has more parts in the box. Here is what the names mean.</p>
<table><tr><th>Kit</th><th>What's in it</th></tr>
<tr><td style="white-space:nowrap"><strong>2-piece</strong></td><td>Clutch plate and cover (pressure plate)</td></tr>
<tr><td style="white-space:nowrap"><strong>3-piece</strong></td><td>Plate, cover, and a release bearing or CSC</td></tr>
<tr><td style="white-space:nowrap"><strong>4-piece</strong></td><td>All of that, plus a flywheel</td></tr></table>
<h2>What each part does</h2>
<ul><li><strong>Clutch plate:</strong> the part that wears out. It joins the engine to the gearbox so the wheels turn. You may see it called the clutch disc.</li>
<li><strong>Cover:</strong> presses the plate against the flywheel. Also called the pressure plate.</li>
<li><strong>Release bearing:</strong> pushes on the cover when you press the pedal.</li>
<li><strong>CSC:</strong> short for concentric slave cylinder. Many newer cars have this in place of a plain release bearing. It does the same job using fluid.</li>
<li><strong>Flywheel:</strong> the heavy metal wheel the clutch presses against.</li></ul>
<h2>Which kit should I buy?</h2>
<p>For most cars, a 3-piece kit is the sensible choice. The gearbox has to come off to change a clutch, and that is most of the bill. If you keep the old bearing or CSC and it fails later, you pay for the same work twice.</p>
<p>If a listing says 2-piece, check whether you need to buy the bearing or CSC separately, and add that to the price before you compare.</p>
<h2>Do I need a new flywheel?</h2>
<p>Not always. Many cars, diesels especially, have a <strong>dual mass flywheel</strong>, or DMF. It has springs inside that wear out. Signs include a rattle when the engine is ticking over, or a shudder as you pull away. Ask the garage to check it while the gearbox is off, and to tell you the price before they start.</p>
<h2>Check these before you order</h2>
<ul><li><strong>Engine size and fuel.</strong> Two cars of the same year can take different clutches.</li>
<li><strong>Manual or automatic.</strong> A normal clutch kit is for a manual gearbox.</li>
<li><strong>Diameter and number of teeth.</strong> Good listings show both. Your garage can match them to your old clutch.</li>
<li><strong>Part number.</strong> The surest way to match a kit to your car.</li></ul>"""),
('worn-wheel-bearing-signs','How do I know if my wheel bearing has gone?',
 'The signs of a worn wheel bearing, how to tell it from tyre noise, whether you can keep driving, and what to check before you buy a new one.',
 'The noises to listen for, and why you should not leave it.','Wheel Bearing','Compare wheel bearing prices',
 [('ford-fiesta','Ford Fiesta parts'),('volkswagen-golf','VW Golf parts')],
 """<p>A wheel bearing lets the wheel spin smoothly on its hub. When one wears out, you will usually hear it before you feel it.</p>
<h2>The signs</h2>
<ul><li><strong>A hum, rumble or growl</strong> that gets louder as you go faster.</li>
<li><strong>The noise changes in bends.</strong> Cornering moves the car's weight from one side to the other, so a worn bearing often gets louder or quieter as you turn.</li>
<li><strong>A wobble or vibration</strong> through the steering wheel or the floor.</li>
<li><strong>An ABS warning light.</strong> On many cars the ABS sensor reads from the bearing, so a bad one can set the light off. Other faults can too.</li></ul>
<h2>Could it just be the tyres?</h2>
<p>It could. Worn or uneven tyres can make a very similar hum. Look at your tyres first. If the noise is different on another road surface but stays the same in bends, tyres are more likely. If you can't tell, a garage can lift the car and check each wheel.</p>
<p>Don't swerve on the road to test it.</p>
<h2>Can I keep driving?</h2>
<div class="note"><strong>It isn't safe to leave.</strong> A bearing that fails completely can let the wheel come loose. If the noise is loud, the wheel feels wobbly or the car feels unstable, stop somewhere safe and get help. Otherwise, get it checked straight away.</div>
<p>A badly worn bearing can also fail the MOT.</p>
<h2>What to check before you buy one</h2>
<ul><li><strong>Front or rear.</strong> They are usually different parts.</li>
<li><strong>Bearing only, or a full hub?</strong> Some cars take a bearing that is pressed into the hub. Others take a complete hub with the bearing already inside. The full hub costs more but is often easier to fit.</li>
<li><strong>With or without ABS.</strong> Many bearings have a magnetic ring for the ABS sensor. It has to face the right way when it's fitted.</li>
<li><strong>Nuts and bolts.</strong> Some need to be new each time. Check whether they come in the kit.</li></ul>
<h2>Do I need to change both sides?</h2>
<p>Not usually. Unlike brakes, wheel bearings can be changed one at a time. If the car has done a lot of miles, ask the garage to check the other side while it's up.</p>
<p>Pressing a bearing in takes special tools, so for most people this is a job for a garage. You can still save money by comparing the price of the part first. Ask the garage whether they'll fit a part you've bought yourself.</p>"""),
]
