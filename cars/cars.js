// Built by tools/build_cars.py. Fitment rules come from index.html: edit them there, then rebuild.
(function(){
var WORKER_URL='https://cmcp-ebay.idris-b19.workers.dev';
function detectSearchType(input){
  if(!input)return 'name';
  var trimmed=input.trim();
  var digitsOnly=trimmed.replace(/[^0-9]/g,'');
  var lettersOnly=trimmed.replace(/[^a-zA-Z]/g,'');
  if(digitsOnly.length>=6 && lettersOnly.length<=3)return 'partnumber';
  if(trimmed.length<=20 && digitsOnly.length>=4 && /[A-Z0-9]/.test(trimmed.toUpperCase()) && !/\s/.test(trimmed))return 'partnumber';
  return 'name';
}
var WRONG_NOUNS = [
  'pedal','hose','gasket','seal','sealing ring','clip','retaining',
  'cover','trim','surround','mount','mounting','bracket','bush','bushing',
  'tool','spanner','wrench','socket','washer','shim','pin','cap',
  'bulb','holder','lead','wire','connector','sensor','switch','stopper',
  'brush','squeegee','scraper','sticker','decal','badge','keyring',
  'manual','brochure','poster','toy','model','diecast','rc ',
  'caravan','pond','garden','aquarium','shower','kitchen','drain',
  'motorcycle','motorbike','scooter','moped','bicycle','bike ',
  'basketball','football','hoops','trading card','panini','topps',
  'tamiya','airfix','scalextric','lego','playmobil','figure',
  'tape','protector',
  // Round 2 — tightening junk filter
  'earplug','earplugs','ear plug','foam','noise',
  'sleeve','seating sleeve','seating',
  'thumb nut','wing nut','knurled',
  'terminal','crimp','7mm cable','spark plug cable',
  'keychain','keyring','desk','wall art','ornament',
  'remover','installer','tester','gapping','gauge',
  'boot','rubber boot','tester','puller'
];
var POSITION_WORDS = ['front','rear','left','right','near','off','side','upper','lower','inner','outer','o/s','n/s','genuine','new','used','x','for','fits','the','and','with'];
function coreNouns(partName){
  return partName.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/)
    .filter(function(w){return w.length>2 && POSITION_WORDS.indexOf(w)===-1;});
}
function isRelevantResult(title, partName){
  var t = ' ' + (title||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ') + ' ';
  var core = coreNouns(partName);
  if(core.length===0) return true;
  for(var i=0;i<core.length;i++){
    var w = core[i];
    var wSing = w.replace(/s$/,'');
    if(t.indexOf(' '+w+' ')===-1 && t.indexOf(' '+w)===-1
       && t.indexOf(' '+wSing+' ')===-1 && t.indexOf(' '+wSing)===-1){
      return false;
    }
  }
  for(var j=0;j<WRONG_NOUNS.length;j++){
    var bad = WRONG_NOUNS[j];
    if(partName.toLowerCase().indexOf(bad.trim())!==-1) continue;
    // whole words only: 'toy' must not hide Toyota, 'cap' must not hide Captur
    var w1=' '+bad.trim();
    if(t.indexOf(w1+' ')!==-1||t.indexOf(w1+'s ')!==-1||t.indexOf(w1+'es ')!==-1){
      return false;
    }
  }
  return true;
}
// === VEHICLE MAKE FILTER ===
// Drop listings that mention OTHER car makes but not the user's car make.
// Allows universal parts (no make mentioned) and multi-fit listings.
var VEHICLE_MAKES = ['bmw','vw','volkswagen','ford','vauxhall','audi','mercedes','benz','renault','peugeot','citroen','fiat','toyota','honda','nissan','mazda','hyundai','kia','skoda','seat','mini','opel','volvo','jaguar','porsche','ferrari','lamborghini','maserati','bentley','tesla','jeep','chevrolet','mitsubishi','subaru','suzuki','lexus','infiniti','alfa','saab','dacia','smart','mclaren','lotus','aston','rover'];
var MAKE_ALIASES = {
  'volkswagen':['vw','volkswagen'],
  'vw':['vw','volkswagen'],
  'mercedes-benz':['mercedes','benz'],
  'mercedes':['mercedes','benz'],
  'land rover':['rover','land rover'],
  'range rover':['rover','range rover','land rover'],
  'aston martin':['aston','aston martin'],
  'alfa romeo':['alfa','alfa romeo']
};
function vehicleMakeOK(title, vehicleMake){
  if(!vehicleMake) return true;
  var t = ' ' + (title||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ') + ' ';
  var userMake = vehicleMake.toLowerCase().trim();
  var aliases = MAKE_ALIASES[userMake] || [userMake];
  var titleMakes = [];
  for(var i=0;i<VEHICLE_MAKES.length;i++){
    var m = VEHICLE_MAKES[i];
    if(t.indexOf(' '+m+' ')!==-1) titleMakes.push(m);
  }
  if(titleMakes.length===0) return true; // universal part — no makes mentioned
  for(var j=0;j<aliases.length;j++){
    if(titleMakes.indexOf(aliases[j])!==-1) return true; // user's make is in title
  }
  return false; // title mentions makes but none match user's vehicle
}
// === FIT CHECK (v28) ===
// Compares the FULL listing title with the car from the reg.
// 'match' = names this make and model, and no year in the title rules the car out.
// 'check' = not enough information.  'wrong' = names other cars, wrong years or wrong end of the car.
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function normT(x){return ' '+String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';}
function modelNames(v){
  var make=normT(v&&v.make).trim();
  var words=String((v&&v.model)||'').toLowerCase().split(/\s+/).filter(Boolean);
  if(!words.length)return [];
  var a=normT(words[0]).trim(), b=normT(words[1]).trim(), out=[], m;
  if((m=a.match(/^m?([1-8])\d\d[a-z]*$/))&&make==='bmw')out.push(m[1]+' series',a);
  else if(b==='series'||b==='class')out.push(a+' '+b);
  else if(make.indexOf('mercedes')===0&&(m=(a+b).match(/^([a-z]{1,3})\d{2,3}/)))out.push(m[1]+' class',(a+' '+b).match(/^[a-z]+ ?\d+/)[0]);
  else if(['range','grand','santa','land','model','new','rav','cooper'].indexOf(a)!==-1&&b)out.push(a+' '+b);
  else if(a.length===1||/^\d$/.test(a)){var mk=MAKE_ALIASES[make]||[make];mk.forEach(function(k){out.push(k+' '+a,k+a);});}
  else out.push(a);
  return out;
}
function titleYears(title){
  var out=[],m,now=new Date().getFullYear()+1,t=String(title||'');
  function full(y){y=parseInt(y,10);return y<100?(y>50?1900+y:2000+y):y;}
  var re=/\b((?:19|20)\d\d)\s*(?:-|–|to|>|\/)\s*((?:19|20)\d\d|\d\d(?!\d)|on(?:wards)?|present)?/gi;
  while((m=re.exec(t)))out.push([full(m[1]),m[2]&&/\d/.test(m[2])?full(m[2]):now,!(m[2]&&/\d/.test(m[2]))]);
  if(!out.length){re=/(?:^|\s)([012]\d)\s?(?:-|to)\s?([012]\d)?(?=\s|$|\.)/g;
    while((m=re.exec(t)))out.push([full(m[1]),m[2]?full(m[2]):now,!m[2]]);}
  return out.filter(function(r){return r[1]>=r[0]&&r[0]<=now;});
}
function partEnd(x){var t=normT(x),f=/ front /.test(t),r=/ rear /.test(t);return f&&!r?'Front':r&&!f?'Rear':'';}
function isSafetyPart(p){return !/fluid|cleaner|light|lamp|bulb/i.test(p)&&/\bbrake|caliper|\babs\b|steering|tie rod|track rod|wishbone|control arm|ball joint|shock|strut|coil spring|suspension|wheel bearing|anti roll/i.test(p);}
function isUniversalPart(p){return /\boil \d|engine oil|fluid|coolant|antifreeze|bulb|tyre|tire/i.test(p);}
// Same car, wrong engine: eBay confirms make, model and year, but not petrol or diesel or engine size.
function isEnginePart(p){return /filter|clutch|flywheel|timing|water pump|thermostat|plug|alternator|starter|radiator|catalytic|dpf|exhaust|silencer|flexi|turbo|injector|gasket|belt|compressor|\bservice\b/i.test(p)&&!/cabin|pollen/i.test(p);}
function engineCheck(title,v){
  var t=normT(title),raw=(v&&v.raw)||{},fuel=String(raw.fuelType||'').toLowerCase(),cc=parseInt(raw.engineCapacity,10);
  var diesel=/ (diesel|tdci|tdi|hdi|bluehdi|cdti|dci|crdi|jtd|jtdm|multijet|cdi|ddis|d 4d|duratorq) /.test(t.replace(/(\d)(tdci|cdti|tdi|hdi|dci|crdi)/g,'$1 $2')),petrol=/ (petrol|ecoboost|tsi|tfsi|fsi|vti|vvt|zetec|duratec|mpi|gdi|t gdi) /.test(t.replace(/ focus zetec| fiesta zetec/g,' '));
  var isD=/diesel/.test(fuel),isP=/petrol/.test(fuel)&&!isD;
  if(isP&&diesel&&!petrol)return 'wrong';
  if(isD&&petrol&&!diesel)return 'wrong';
  var sizes=String(title).match(/\b[0-7]\.\d(?=\b|[a-z])/gi);
  if(cc>600&&sizes&&sizes.length&&!sizes.some(function(x){return Math.abs(parseFloat(x)-cc/1000)<0.076;}))return 'wrong';
  return sizes&&cc>600?'ok':'unknown';
}
function fitOf(title,part,v,ebayFit){
  var eng=isEnginePart(part)?engineCheck(title,v):'';
  if(eng==='wrong')return {level:'wrong'};
  var want=partEnd(part),got=partEnd(title);
  if(want&&got&&want!==got)return {level:'wrong'};
  if(!vehicleMakeOK(title,v&&v.make))return {level:'wrong'};
  var yr0=parseInt(v&&v.year,10),ys0=titleYears(title);
  if(yr0&&ys0.length&&!ys0.some(function(r){return yr0>=r[0]&&yr0<=r[1];}))return {level:'wrong'};
  if(ebayFit==='exact')return {level:'match',years:eng!=='unknown',text:'eBay lists this for your '+[v.year,v.make].join(' ')+' '+String(v.model||'').split(' ')[0]+(eng==='unknown'?'. Check your engine size':'')};
  if(detectSearchType(part)==='partnumber')return {level:'check',text:'Check this number matches your old part'};
  if(isUniversalPart(part))return {level:'check',text:'Check the size or spec for your car'};
  var t=normT(title),names=modelNames(v),year=parseInt(v&&v.year,10);
  var mk=normT(v&&v.make).trim(),als=MAKE_ALIASES[mk]||MAKE_ALIASES[mk.replace(' ','-')]||[mk];
  var hasMake=als.some(function(a){return t.indexOf(' '+a+' ')!==-1;});
  var hasModel=names.some(function(n){return t.indexOf(' '+n+' ')!==-1;});
  var yrs=titleYears(title);
  if(year&&yrs.length&&!yrs.some(function(r){return year>=r[0]&&year<=r[1];}))return {level:'wrong'};
  if(!hasModel||(!hasMake&&!/[a-z]{4}/.test(names[0]||'')))return {level:'check',text:'Seller\'s title doesn\'t name your model'};
  if(year&&yrs.length){
    var stale=yrs.every(function(r){return year<r[0]||year>r[1]||(r[2]&&year-r[0]>8);});
    if(stale)return {level:'check',text:'Listed for an older shape: check it fits'};
    return {level:'match',years:true,text:'Title lists your model and year'};
  }
  return {level:'match',years:false,text:'Title lists your model. Check the year'};
}
function openPic(img){
  var d=document.createElement('div');d.className='picbox';
  var big=document.createElement('img');big.src=img.src.replace(/s-l\d+\./,'s-l1600.');big.alt=img.alt;
  big.onerror=function(){big.onerror=null;big.src=img.src;};
  var p=document.createElement('p');p.textContent='Compare the shape, the pipes and the part number with your old part. Photos can be stock pictures. Tap to close.';
  d.appendChild(big);d.appendChild(p);d.onclick=function(){d.remove();};document.body.appendChild(d);
}

var box=document.getElementById('find'),yr=document.getElementById('yr'),out=document.getElementById('out'),btns=[].slice.call(box.querySelectorAll('button')),part='',run=0;
var make=box.dataset.make,model=box.dataset.model;
function note(t){out.innerHTML='<p class="note">'+t+'</p>';}
async function go(){
  if(!part)return;
  if(!yr.value){note('Choose your year first, so we can check the fit.');yr.focus();return;}
  var me=++run,v={make:make,model:model,year:yr.value,raw:{}},name=v.year+' '+make+' '+model;
  note('Checking live prices for your '+esc(name)+'…');
  try{
    var r=await fetch(WORKER_URL+'/ebay?part='+encodeURIComponent(part)+'&vehicle='+encodeURIComponent(name)+'&type=name');
    if(!r.ok)throw 0;
    var d=await r.json();if(me!==run)return;
    var rows=(d.items||[]).filter(function(x){if(x.isUsed||x.fit!=='exact'||!isRelevantResult(x.title,part))return false;x._f=fitOf(x.title,part,v,x.fit);return x._f.level==='match'&&/^https:\/\/www\.ebay\./.test(x.url);});
    rows.sort(function(a,b){return a.totalPrice-b.totalPrice;});
    if(!rows.length){note('We couldn\'t find a '+esc(part.toLowerCase())+' listing that clearly matches a '+esc(name)+'. <a href="/?part='+encodeURIComponent(part)+'">Try with your reg</a>.');return;}
    var h='<h2>'+esc(part)+' for a '+esc(name)+'</h2>';
    if(isSafetyPart(part))h+='<p class="note"><strong>Safety part.</strong> Check the part number with the seller or a garage before you buy. Cars of the same model can have different brakes or suspension.</p>';
    if(isEnginePart(part))h+='<p class="note"><strong>Check your engine.</strong> These match your year, but not your engine size or fuel. <a href="/?part='+encodeURIComponent(part)+'">Search with your reg</a> to narrow it down.</p>';
    rows.forEach(function(x){h+='<div class="row">'+(/^https:\/\//.test(x.image||'')?'<img loading="lazy" alt="Photo of the part" src="'+esc(x.image)+'">':'<span></span>')+'<div><div class="t">'+esc(x.title)+'</div><div class="f">✓ eBay lists this for your '+esc(name)+'</div><div class="s">eBay seller: '+esc(x.seller)+'</div><div class="buy"><div><div class="price">£'+Number(x.totalPrice).toFixed(2)+'</div><div class="s">'+(x.deliveryCost===undefined?'Check delivery on eBay':'including delivery')+'</div></div><a class="btn" target="_blank" rel="sponsored noopener" href="'+esc(x.url)+'">Buy on eBay</a></div></div></div>';});
    out.innerHTML=h;
  }catch(e){if(me===run)note('We couldn\'t load prices just now. Please try again in a minute.');}
}
btns.forEach(function(b){b.addEventListener('click',function(){btns.forEach(function(x){x.classList.remove('on');x.removeAttribute('aria-pressed');});b.classList.add('on');b.setAttribute('aria-pressed','true');part=b.textContent;go();if(yr.value)out.scrollIntoView({behavior:'smooth',block:'start'});});});
yr.addEventListener('change',go);
out.addEventListener('click',function(e){
  if(e.target.tagName==='IMG')openPic(e.target);
  if(e.target.classList.contains('btn')){try{navigator.sendBeacon?fetch(WORKER_URL+'/track-click?supplier=eBay&part='+encodeURIComponent(part)+'&vehicle='+encodeURIComponent(yr.value+' '+make+' '+model),{keepalive:true}):0;}catch(x){}}
});
window._cars={fitOf:fitOf};
})();
