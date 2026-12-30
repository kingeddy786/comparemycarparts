// Built by tools/build_cars.py. Fitment rules come from index.html: edit them there, then rebuild.
(function(){
var WORKER_URL='https://cmcp-ebay.idris-b19.workers.dev';
var FEEDS_URL='https://cmcp-feeds.idris-b19.workers.dev';
var GSF_LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQBAMAAAB8P++eAAAAElBMVEX7/v377+/mQ0nsGyPvGCTmGSQyW669AAAEyUlEQVR42u2WTW8byRGGn2oO1mIcc7pIAZaUrDScFZA9WRK598RGfvYmQu6SRSNAsIDXHEp7ULwx2TX2QaNNyMphSH0kPuSYg+cy3dVvVXVXvVXdMuZ/+wJfgF+AnwEGNBShVEW10L4AYagqpQAg9CnIAMRXV8U5jFezHOhHzuedY4PSIgA+Q8YgXnLuBjJ4YZICX18Y6Hh6MFn77fRai4HzlAD8oqyLy/2LCjAbXVQtTg6LWWcPQv7V3wyAhn9+e8m0XW86K1sDtWlPrRdrCWnuvf3Ujn1+f+ZIAPysupMs/hLutTZCFyMAkh7Eax79M1GMhGF/+NvWhAKwOjdAFXB7AM1ALgBkSEwGGCB6/GcDv1M3Mlbt0rAUfsQg5cCoVmt1sj8ATMlmB0sAHSfbP3xrG4fxeDNMkCRaiLiB9Be5Bz/Z7OjNNFNVBajNA5D51QdAjq2OICWwMJgfpZNazwBiTKtySrDoQHRzdX4ajb4ZA55e5zNLLSPQsopkwQE65oKpGUI08IpRFd8B/zoDBjlZXhsQ+3Xv+4cR9spe1Zv0yMDIKN4CTMPFJj8SrfV+cq9GSzNwWd1bUwzwqvO5mskfyA41/gd7JBJsBiDyoMrSGpkeWXTiOsF36h6/0/iIFBI3e1zmiQ1hYp90+I41KfoROF6RkX9olYYzYAHQS4lvfE2KzhhIic5vbn73AzS/7FB29aBqoLm+ttGT5z+0vp72mua6gQASwRcqlyYXbQSTcXm3ZfPUHqaYAaRJjPFZugtw/pmWMlDAP7x+Nj21DaXf5JP/BvoxQEqnbRNo1U4TEB/WjIZ1ctduW/ak9fhxCjv6QKCD+CDMj12vTu4l0n9kB4htfoKlj+GnVxukHB75cDPZbn9FoaEgOKtp/qllAaJHVnT67aT/+wggdWBlZDFJxL47F5Kio1kuiwFCUhnMRCHmNUla4rqRxsuJ0jmellOTXrGcKGPrhVJYzRTNjQyKujwvpzoGKJEhcDmGRR/AQ7mcHAS1zKgOzuxPL6/e1cOFoaPlKTKwH7M4NTSBOChkQ9OzCk7H/0ivFgkLLxLwdQrFW8McxJHVjMwhSfQUjTdITDWoW26BKCR18bqYzcTDVZyblsq55CCv4hLZVp+IR+Rl3CaLcjJs75lcBvFA3PJ5fleUHpmAMQfxyXjhhFUF3r8aI9HwczrwIYmJA1U9AM2r12G2NrFQPIrDoo54ssiAOSnxAgaaV3FIEMSlfva9tT1ee4j2o80xsEODd5n66xkZEOfLeYKEAYWzfXzGAiG6FbCaHSBOQD7FRapUVCOi6Q1QuahiEufPAE8cQYDVKCaNcXsEfhIdkFr/+DIK4n9leZLXGqCzS/MJ/fVRPfo7Xd012bmN4k+/2qq7vyokbHWfNvr0OY2MAYned0slbigJNFlEclM3aO+fDMDd6kiYtkWYClsR3YaX+4s+kqeKuL4Lo4loAlWKahFCPxgfSyIy1Z70S2ro7EHYkdv9Ci+vu1tbIjfcXNNA4z/vyM3tTdN0d3Pr7IHUu9G6W43qdfe2fi5uFEbzS6NPmvpJfN/c1InOHpBf2xPbS9zsvN+6se7HA7ltKHu2dfvx4H3Yzc1B1o/hEqa6abES79uy5K1Qvrya/0+B/wZtcT8pPfB/lAAAAABJRU5ErkJggg==';
// === TYRES ===
// Tyres go by size, not by car: sellers list valve caps, jacks and spare wheels under "tyres" for every car.
function tyreSizes(t){
  var out=[],m,re=/(?:^|[^\d])([1-3]\d5|1[0-9]0|2[0-4]0)(?:\s?[\/-]\s?|\s)([2-9][05])(?:\s?[\/-]?\s?(?:zr|r|b)?\s?)(1[0-9]|2[0-4])(?!\d)/gi;
  while((m=re.exec(String(t||''))))out.push(m[1]+'/'+m[2]+' R'+m[3]);
  re=/(?:^|[^\d])([1-3]\d5)([2-8][05])(1[2-9]|2[0-4])(?!\d)/g; // 2055516
  if(!out.length&&/\bty?i?res?\b/i.test(t||''))while((m=re.exec(String(t))))out.push(m[1]+'/'+m[2]+' R'+m[3]);
  return out;
}
function isTyreSearch(p){
  if(/sensor|tpms|valve|pump|inflat|compressor|weld|lever|repair|gauge|foam|jack|\bbags?\b|chain|cover|shine|dressing|clean|paint|chalk|seal|changer|spanner|brace|alloy|wheel|spare|space ?saver|inner tube|kit\b|pressure|puncture/i.test(p||''))return false;
  return /\b(tyres?|tires?)\b/i.test(p||'')||(tyreSizes(p).length>0&&detectSearchType(p)==='name');
}
function tyreQuery(p){var z=tyreSizes(p)[0],x=tyreWords(p).join(' ');return (x?x+' ':'')+z+' tyre';}
// anything typed besides the size, such as a brand or "winter"
function tyreWords(p){
  return String(p||'').toLowerCase().replace(/\d{3}\s?[\/ -]?\s?\d{2}\s?[\/ -]?\s?(zr|r|b)?\s?\d{2}(?!\d)/g,' ').replace(/[^a-z0-9]+/g,' ').split(' ').filter(function(w){
    return w.length>2&&!/^(tyres?|tires?|front|rear|new|used|cheap|best|car|van|set|pair|for|and|the|two|four|size|part|worn|\d+[a-z]?)$/.test(w);
  });
}
function isRealTyre(title,p){
  var z=tyreSizes(p)[0],got=tyreSizes(title),t=normT(title);
  if(!z||!got.length||!got.every(function(g){return g===z;}))return false;
  if(/ (alloys?|wheels?|rims?|spare|space saver|spacesaver|inner tubes?|valves?|caps?|stickers?|sensors?|covers?|chains?|toy|poster|jack) /.test(t))return false;
  return tyreWords(p).every(function(w){return t.indexOf(w)!==-1;});
}
function tyreCount(title){
  var t=String(title||'').toLowerCase(),m=t.match(/(?:^|\s)([1-4])\s?x(?=\s)/)||t.match(/(?:^|\s)x\s?([1-4])(?=\s|$)/)||t.match(/\bset of ([2-4])\b/)||t.match(/^\s*([2-4])\s?\(/);
  return m?+m[1]:/\bpair\b/.test(t)?2:0;
}
function tyreText(r,p){
  var n=tyreCount(r.title),z=tyreSizes(p)[0],each=Number(r.totalPrice||r.price)/(n||1);
  return 'Size '+z+'. '+(n>1?'Price is for '+n+' tyres (£'+each.toFixed(2)+' each)':n===1?'Price is for 1 tyre':'Check how many tyres the price covers')+(r.isUsed?'. Part worn: check the tread depth and age':'');
}
function tyreBox(p){
  return '<div class="fitnote"><strong>What size are your tyres?</strong> It\'s written on the side of the tyre, like <b>205/55 R16</b>. Cars of the same model can have different sizes, so copy it from your own tyre.'
    +'<form class="tyref" onsubmit="tyreGo(event)"><input id="tyreIn" type="text" placeholder="205/55 R16" aria-label="Tyre size" autocomplete="off" maxlength="30"/><button type="submit" class="btn-y">Find tyres</button></form><div id="tyreErr" role="alert"></div></div>';
}
function tyreGo(e){
  e.preventDefault();
  var x=document.getElementById('tyreIn').value.trim(),z=tyreSizes(x+' tyre')[0];
  if(!z){document.getElementById('tyreErr').textContent='Type all three numbers from your tyre, like 205/55 R16.';return;}
  var extra=tyreWords(document.getElementById('partIn').value).join(' ');
  document.getElementById('partIn').value=(extra?extra+' ':'')+z+' tyres';
  doSearch();
}
function detectSearchType(input){
  if(!input)return 'name';
  var trimmed=input.trim();
  if(tyreSizes(trimmed).length&&/^[\d\s\/\-.,a-z]+$/i.test(trimmed)&&/^\d{3}[\s\/]/.test(trimmed))return 'name'; // "205 55 16"
  if(/^\d{1,2}\s?w\s?-?\s?\d{2}$/i.test(trimmed)||/^\d{3}\s?\/\s?\d{2}/.test(trimmed))return 'name'; // oil grade or tyre size
  if(/^[a-z]{1,4}[ -](?!(19|20)\d\d$)\d{4,}[a-z]?$/i.test(trimmed))return 'partnumber'; // "BBP 1864"
  if(/^\d[\d ]+$/.test(trimmed)&&trimmed.replace(/ /g,'').length>=8)return 'partnumber'; // "34 21 6 761 239"
  var digitsOnly=trimmed.replace(/[^0-9]/g,'');
  var lettersOnly=trimmed.replace(/[^a-zA-Z]/g,'');
  if(digitsOnly.length>=6 && lettersOnly.length<=3)return 'partnumber';
  if(trimmed.length<=20 && digitsOnly.length>=4 && /[A-Z0-9]/.test(trimmed.toUpperCase()) && !/\s/.test(trimmed))return 'partnumber';
  return 'name';
}
// === GSF BY PART NUMBER ===
// eBay says which parts fit the car. We take the maker's part number from listings that name the car,
// and show GSF's price for that same maker and number. Never guesses from a part name alone.
var GSF_NAME='GSF Car Parts';
// Makers to ask eBay for by name, so their part numbers can be looked up at GSF, My Motor World and Demon Tweeks
function gsfBrands(p){
  if(isDustKit(p))return ['febi','monroe','sachs','kyb'];
  if(/brake|caliper/i.test(p))return ['febi','quinton hazell','ebc','textar','brembo','delphi','bosch'];
  if(/filter/i.test(p))return ['bosch','quinton hazell','mann','febi','blue print','mahle','k&n'];
  if(/clutch|flywheel/i.test(p))return ['luk','sachs','valeo'];
  if(/shock|strut|spring|suspension/i.test(p))return ['kyb','quinton hazell','sachs','monroe','bilstein'];
  if(/wishbone|control arm|ball joint|tie rod|track rod|drop link|anti.?roll|bush/i.test(p))return ['febi','quinton hazell','lemforder','delphi','trw'];
  if(/belt|water pump|tensioner/i.test(p))return ['gates','quinton hazell','ina','skf','febi'];
  if(/bearing/i.test(p))return ['skf','quinton hazell','fag','febi'];
  if(/plug|coil|sensor|battery|wiper/i.test(p))return ['bosch','ngk','denso','delphi','valeo','febi'];
  if(/alternator|starter|radiator|condenser|compressor/i.test(p))return ['valeo','quinton hazell','bosch','nissens','denso'];
  return ['febi','quinton hazell','bosch','delphi'];
}
function partNumbers(title){
  var t=String(title||'').toUpperCase(),out={},m;
  var re=/\b(P ?\d\d ?\d\d\d|[0F] ?\d\d\d ?[0-9A-Z]{3} ?[0-9A-Z]{3})\b/g;
  while((m=re.exec(t))){var j=m[1].replace(/ /g,'');if(/^P\d{5}$|^[0F]\d{3}[0-9A-Z]{6}$/.test(j))out[j]=1;}
  t.split(/[\s,;:()\[\]|]+/).forEach(function(w){
    w=w.replace(/[^A-Z0-9]/g,'');
    if(w.length<4||w.length>16||(w.match(/\d/g)||[]).length<3)return;
    if(/^(19|20)\d\d$|^(19|20)\d\d(19|20)?\d\d$|^\d+(MM|CC|KW|BHP|HP|ML|L|V|W|AH|X)$|^MK\d|^\d+X\d+/.test(w))return;
    out[w]=1;
  });
  return Object.keys(out);
}
function titleNamesModel(title,v){
  var t=normT(title);
  return modelNames(v).some(function(n){return t.indexOf(' '+n+' ')!==-1;});
}
// Filters: most titles only list part numbers, so eBay's own fit list is enough. A car can have several types
// (one per engine), so titles that share a number are grouped into types and shoppers are told to match the number.
function isFilterPart(p){return /\b(oil|air|cabin|pollen|fuel) filters?\b/i.test(p)&&!/housing|cover|\bcap\b|bracket|gasket|seal|sensor|cooler|hose|pipe/i.test(p);}
function filterTypes(items,part,v){
  var root={},info={},seen={};
  function find(n){while(root[n]!==n)n=root[n];return n;}
  var rows=[];
  items.forEach(function(r){
    var k=normT(r.title);
    if(r.isFeed||r.isUsed||r.fit!=='exact'||seen[k]||!vehicleMakeOK(r.title,v&&v.make)||!isRelevantResult(r.title||'',part))return;
    seen[k]=1;
    var ns=partNumbers(r.title);if(!ns.length)return;
    ns.forEach(function(n){if(!root[n])root[n]=n;root[find(n)]=find(ns[0]);});
    rows.push({n:ns[0],named:titleNamesModel(r.title,v),eng:isEnginePart(part)?engineCheck(r.title,v):'unknown'});
  });
  rows.forEach(function(r){
    var i=info[find(r.n)]=info[find(r.n)]||{titles:0,named:0,ok:0,wrong:0};
    i.titles++;if(r.named)i.named++;if(r.eng==='ok')i.ok++;if(r.eng==='wrong')i.wrong++;
  });
  var good=Object.keys(info).filter(function(k){return info[k].titles>1&&!(info[k].wrong>info[k].ok);});
  return {count:good.length,of:function(n){n=String(n);if(!root[n])return null;var k=find(n);return {id:k,i:info[k],good:good.indexOf(k)!==-1,bad:info[k].wrong>info[k].ok};}};
}
// Cheapest of each type first (engine match, then the type most sellers list), then the rest
function gsfByType(rows,types){
  rows=rows.filter(function(r){r._t=types.of(r.gsfNo);return r._t&&!r._t.bad;});
  if(rows.some(function(r){return r._t.good;}))rows=rows.filter(function(r){return r._t.good;});
  rows.sort(function(x,y){return (y.inStock-x.inStock)||((y._t.i.ok>0)-(x._t.i.ok>0))||(y._t.i.titles-x._t.i.titles)||(x._t.id<y._t.id?-1:x._t.id>y._t.id?1:0)||(x.price-y.price);});
  var had={},lead=[],rest=[];
  rows.forEach(function(r){if(had[r._t.id])rest.push(r);else{had[r._t.id]=1;lead.push(r);}});
  rows=lead.concat(rest).slice(0,6);
  rows.forEach(function(r,i){r.gsfRank=i;r.typeLead=lead.indexOf(r)!==-1;r.gsfTypes=types.count;delete r._t;});
  return rows;
}
var TYPE_NOTE='Your car can take different filters. Match the number on your old one';
// A kit that names this car counts even when the seller doesn't say "service" (e.g. "5W-30 GLA 5L Kit")
function isNamedKit(title,part,v,fit){
  return fit==='exact'&&isServiceKit(part)&&titleNamesModel(title,v)&&/\bkits?\b/i.test(title)&&(oilGrades(title).length>0||/\bfilters?\b/i.test(title))&&!/gearbox|transmission|brake|cover|housing|motor ?cycle|motor ?bike/i.test(title);
}
// Common misspellings. This matters for safety too: "break disk" must get the same fit checks as "brake disc"
var SPELL=[[/\b(break|brak|braek|brke)(s?)\b/gi,'brake$2'],[/\b(disk|disck|dics)(s?)\b/gi,'disc$2'],[/\bbrakepads?\b/gi,'brake pads'],[/\bbrake ?disks?\b/gi,'brake discs'],[/\b(clucth|cluch|cluth|cltch|cutch)\b/gi,'clutch'],[/\b(exaust|exhast|exhuast|exausht|exhoust)(s?)\b/gi,'exhaust$2'],[/\b(altenator|alternater|altinator|alternador)(s?)\b/gi,'alternator$2'],[/\b(radiater|raditor|radaitor)(s?)\b/gi,'radiator$2'],[/\b(fliter|filtre|fillter|filtter)(s?)\b/gi,'filter$2'],[/\b(calliper|calaper|caliber)(s?)\b/gi,'caliper$2'],[/\b(suspention|suspenion|suspension|suspenshun)\b/gi,'suspension'],[/\b(absorver|absober|absorbor)(s?)\b/gi,'absorber$2'],[/\b(battry|batery|battary)\b/gi,'battery'],[/\bsparkplug(s?)\b/gi,'spark plug$1'],[/\b(baring|bareing|berring)(s?)\b/gi,'bearing$2'],[/\b(whipper|wipper)(s?)\b/gi,'wiper$2'],[/\b(steer?ring|stearing)\b/gi,'steering'],[/\b(pollan|polen)\b/gi,'pollen'],[/\b(censor|senser)(s?)\b/gi,'sensor$2']];
function fixSpelling(p){
  if(detectSearchType(p)==='partnumber')return p;
  var f=SPELL.reduce(function(s,r){return s.replace(r[0],r[1]);},String(p));
  // front and rear arms are different parts at very different prices, so never compare the two
  return isArmSearch(f)&&!partEnd(f)?'Front '+f:f;
}
function spellNote(typed,part){return typed?'<div class="fitnote note">Showing results for <strong>'+esc(part)+'</strong>. You typed “'+esc(typed)+'”.'+(isArmSearch(part)&&!partEnd(typed)?' Need a rear one? Search for <strong>Rear Suspension Arm</strong>.':'')+'</div>':'';}
// GSF prices many brake discs one at a time, while eBay sellers mostly sell pairs
var DISC_NOTE='Price for 1 disc, you need 2';
function isSingleDisc(title,part){return /\bdis[ck]s?\b/i.test(part)&&/\bsingle\b/i.test(title||'')&&/\bdis[ck]\b/i.test(title||'');}
// "Pair" or "2x" is a pair. A title that only says "Brake Disc" could be either, so say so rather than guess
var DISC_ASK='The shop doesn\'t say if this is for 1 disc or 2. Check before you buy';
function discCount(title,part){
  var t=String(title||'');
  if(!/\bbrake dis[ck]s?$/i.test(String(part||'').trim())||!/\bdis[ck]s?\b/i.test(t)||isBundle(t,part))return '';
  if(isSingleDisc(t,part))return 'one';
  if(/\bpairs?\b|\b(2|two) ?(x|pcs?|pieces?)\b|\bx ?2\b|\b2 (front |rear |vented |solid |coated )*(brake )?dis[ck]s\b/i.test(t))return 'pair';
  return /\bdis[ck]s\b|\bset\b/i.test(t)?'':'ask';
}
// Shock absorbers are often sold for one side only. Only said when the title makes it clear.
var SHOCK_NOTE='Price for 1 side. They are usually changed in pairs';
function isSingleShock(title,part){
  var t=String(title||'').replace(/\b(left|right)[ -]hand[ -]drive\b|\btwin[ -]?tube\b/gi,' ');
  if(!/\bshock|\bstruts?\b/i.test(part)||!/\bshock|\bstruts?\b|\bdampers?\b/i.test(t)||!isRelevantResult(title,part))return false;
  if(/\bpairs?\b|\b(2|two|4|four) ?(x|\*|×|pcs?|pieces?)(?![a-z])|\bx ?[24]\b|\bset\b|\bboth\b|\bkit\b|\babsorbers\b|\bshocks\b|\bleft\b.{0,8}\bright\b|\bright\b.{0,8}\bleft\b|\b(l|lh|n\/s) ?[&+\/] ?(r|rh|o\/s)\b/i.test(t))return false;
  return /\bsingle\b|\bx ?1\b|\b1 ?x\b|\bleft\b|\bright\b|\b(lh|rh|lhs|rhs|nsf|osf|nsr|osr)\b|\bn\/s\b|\bo\/s\b|\bpassenger\b|\bdriver'?s?\b|\b(near|off) ?-?side\b/i.test(t);
}
// GSF: free Click & Collect from its stores, and free UK mainland delivery on orders over £25 (gsfcarparts.com/branches).
// We only know GSF has the part, not which store, so people are told to check their store first.
var COLLECT_NOTE='Free Click & Collect from GSF stores. Check your store has it before you go';
// My Motor World collects from selected stores only, and asks people to wait for a message first
var MMW_STORES='https://www.awin1.com/cread.php?awinmid=47487&awinaffid=2851027&clickref=cmcp&p='+encodeURIComponent('https://www.mymotorworld.com/stores');
function isMmw(r){return !!r.isShop&&((r.sup&&r.sup.n)||r.supplier)==='My Motor World';}
function canCollect(r){return (!!r.isGsf||isMmw(r))&&!!r.inStock;}
function collectNote(r){return isMmw(r)?'Free Click &amp; Collect from selected stores in England and Wales. Wait for their ready message before you go. <a href="'+esc(MMW_STORES)+'" target="_blank" rel="sponsored noopener">Find a store</a>':esc(COLLECT_NOTE);}
function gsfDelivery(price){return Number(price)>25?'Free delivery over £25':'Delivery extra under £25';}
// Part number searches have no part name to go by, so read the count from the title: "2x Brake Discs", "Pair", "Set of 4 plugs"
function numberCount(title){
  var t=' '+String(title||'')+' ',m;
  if(/\bpads?\b(?!.{0,30}\bdis[ck]s?\b)|\bshoes?\b|\bkits?\b/i.test(t)&&!/\bdis[ck]s?\b/i.test(t))return 0; // pads, shoes and kits are always sold as a set
  if((m=t.match(/(?:^|[\s(\[])([2-8]) ?[x×*] ?(?=[a-z])/i)))return Number(m[1]);
  if((m=t.match(/[\s(]x ?([2-8])(?=[\s)\].,])/)))return Number(m[1]); // small x only: "X2" is a BMW
  if((m=t.match(/\b(?:set|pack) of ([2-8])\b/i)))return Number(m[1]);
  return /\b(pair|twin ?pack)\b/i.test(t)?2:0;
}
function numberText(title){var n=numberCount(title);return n?'for '+n:/\bbrake dis[ck]\b/i.test(title||'')&&!/\bdis[ck]s\b|\bpads?\b|\bset\b/i.test(title||'')?(/\bsingle\b|\(?\b1 ?(pcs?|x)\b/i.test(title)?'for 1':'1 or 2? Check'):'';}
function numberNote(title){var u=numberText(title);return u==='1 or 2? Check'?DISC_ASK:/^for [2-8]$/.test(u)?'Price is for '+u.slice(4)+', not 1':'';}
function unitText(title,part){if(detectSearchType(part)==='partnumber')return numberText(title);var m=isSideSearch(part)?mirrorSide(title):'';if(isArmSearch(part)){var e=partEnd(title).toLowerCase()||'front or rear?';return m==='Left'||m==='Right'?e+', '+m.toLowerCase()+' side':e;}var dc=discCount(title,part);if(dc==='pair')return 'for a pair';if(dc==='ask')return '1 or 2? Check';return isSingleDisc(title,part)?'for 1 disc':m==='Left'?'left side':m==='Right'?'right side':isSingleShock(title,part)?'for 1 side':'';}
// A clutch with a flywheel in the box costs far more than a clutch alone, so say so
var ARM_NOTE='Title doesn\'t make clear if this is a front or rear arm. Check before you buy';
var FLY_NOTE='Includes a flywheel, so it costs more than a clutch on its own';
function hasFlywheel(title,part){
  var t=String(title||'');
  return /\bclutch (kit|plate|disc)/i.test(part)&&!/flywheel/i.test(part)&&!/\b(without|no|not|excl\w*|less) (\w+ ){0,3}fly ?wheel|fly ?wheel (not|bolts?|conversion only)/i.test(t)&&/(\b(with|inc\w*|and|plus)\b|&|\+) ?(\w+ ){0,3}(fly ?wheel|dmf\b)|\bfly ?wheel\b.{0,12}\b(clutch|kit|inc\w*)/i.test(t);
}
var MANUAL_NOTE='For cars with a manual gearbox. Automatics usually need a different one';
function isManualOnly(title,part){return /^radiator$/i.test(String(part||'').trim())&&/\bmanual\b/i.test(title||'')&&!/\bauto(matic)?\b/i.test(title||'');}
function unitNote(title,part){return detectSearchType(part)==='partnumber'?numberNote(title):isManualOnly(title,part)?MANUAL_NOTE:isSingleDisc(title,part)?DISC_NOTE:discCount(title,part)==='ask'?DISC_ASK:isSingleShock(title,part)?SHOCK_NOTE:hasFlywheel(title,part)?FLY_NOTE:isArmSearch(part)&&!partEnd(title)?ARM_NOTE:'';}
// Best match / Cheapest. Parts not matched to the car never go above ones that are, in either order.
function canSort(part){return detectSearchType(part)!=='partnumber'&&!isTyreSearch(part)&&!isUniversalPart(part);}
function rowCost(r,part){return Number(r.totalPrice||r.price)*(detectSearchType(part)==='partnumber'?(/^(for 1$|1 or 2)/.test(numberText(r.partTitle))?2:1):isSingleDisc(r.partTitle,part)||discCount(r.partTitle,part)==='ask'?2:1);} // if the title doesn't say, assume 1 disc, so it can't beat a real pair
// "Top rated": most sold on eBay, only from sellers with 99%+ positive feedback. Every number comes from eBay, never filled in.
var TOP_SOLD=50,infoRun=0;
// Discs and pads sold together, or a filter in a kit, is not a fair pick for someone who asked for one of them
function isBundle(title,part){
  var t=String(title||''),pad=/\bpads?\b/i.test(part),disc=/\bdis[ck]s?\b/i.test(part);
  if(pad!==disc&&(/\bdis[ck]s?\b[^,]{0,14}?(\band\b|&|\+|\bwith\b|\/|,)[^,]{0,14}?\bpads?\b/i.test(t)||/\bpads?\b[^,]{0,14}?(\band\b|&|\+|\bwith\b|\/|,)[^,]{0,14}?\bdis[ck]s?\b/i.test(t)||/\bdis[ck]s\b.*\bpads?\b|\bpads?\b.*\bdis[ck]s\b/i.test(t)))return true;
  if(/\bshock/i.test(part)&&!/spring/i.test(part)&&/\bsprings?\b|\bcoil ?overs?\b|\bassembly\b|\bcomplete\b/i.test(t))return true;
  // a clutch with a flywheel costs hundreds more than a clutch kit
  if(/\bclutch/i.test(part)&&!/flywheel|\bdmf\b/i.test(part)&&/fly ?wheel|\bdmf\b/i.test(t))return true;
  return isFilterPart(part)&&(/\bkit\b|\bservice\b/i.test(t));
}
function isTop(r){var i=r.info;return !!i&&!isBundle(r.partTitle,r.part)&&r.fit==='match'&&!isDoubtful(r.fitText)&&!r.isUsed&&i.stock!=='OUT'&&i.pct>=99&&i.score>=1000&&i.sold>=TOP_SOLD&&!(i.reviews>=3&&i.stars<4);}
function infoText(i){
  if(!i)return '';
  var t=[];
  if(i.sold>=10)t.push(Number(i.sold).toLocaleString('en-GB')+' sold');
  if(i.reviews>=3)t.push('Part '+Number(i.stars).toFixed(1)+' out of 5 ('+Number(i.reviews).toLocaleString('en-GB')+' reviews)');
  if(i.score>=100&&i.pct>0)t.push('Seller '+Number(i.pct)+'% positive');
  return t.join(' · ');
}
// Fills in r.info for up to 12 new eBay listings that match the car. Resolves true when something was added.
async function fetchInfo(items,part){
  if(!canSort(part)&&detectSearchType(part)!=='partnumber')return false;
  var list=items.filter(function(r){return !r.isUsed&&!r.isGsf&&!r.isFeed&&/^v1\|\d+\|\d+$/.test(r.itemId||'');});
  list=list.slice().sort(function(a,b){return (a.pop===undefined?99:a.pop)-(b.pop===undefined?99:b.pop);}).slice(0,12);
  if(!list.length)return false;
  try{
    var d=await (await fetch(WORKER_URL+'/ebay-info?ids='+encodeURIComponent(list.map(function(r){return r.itemId;}).join(',')))).json(),n=0;
    list.forEach(function(r){var i=d.info&&d.info[r.itemId];if(i){r.info=i;if(i.stock==='IN')r.inStock=true;n++;}});
    return n>0;
  }catch(e){return false;}
}
// Redraws the results without closing any "See more" list the visitor has opened
function keepOpen(draw){
  var ids=[].map.call(document.querySelectorAll('[id^="more"]'),function(m){return m.hidden?'':m.id;}).filter(Boolean);
  draw();
  ids.forEach(function(id){var m=document.getElementById(id);if(m&&m.hidden&&m.previousElementSibling)m.previousElementSibling.click();});
}
// A price far below every other match is often the wrong part or the wrong photo. Pads and discs are left out: cheap brands are normal there.
var CHEAP_NOTE='Much cheaper than the others. Check the photo and part number before you buy';
// Part number searches: copies are often listed under the real maker's number. The shops tell us who makes that number, so a listing
// that leaves the maker out, or costs far less than the rest, gets a warning and goes below the ones that don't
function markNumber(rows,part){
  var known=rows.filter(function(r){return isTrade(r)&&r.brand;})[0],brand=known?normT(known.brand).trim():'';
  var list=rows.filter(function(r){return !r.isUsed&&!isTrade(r)&&!r.isFeed&&titleHasNumber(r.partTitle,part);});
  function cost(r){return rowCost(r,part);}
  function namesIt(r){var t=normT(r.partTitle);return !brand||t.indexOf(' '+brand+' ')!==-1||t.indexOf(' '+brand.split(' ')[0]+' ')!==-1;}
  list.forEach(function(r){if(!namesIt(r))r.brandWarn='The title doesn\'t say '+known.brand+', who make this number. It may be another make. Ask the seller';});
  var p=list.filter(namesIt).map(cost).sort(function(a,b){return a-b;}),n=p.length;
  if(n<4)return;
  var mid=n%2?p[(n-1)/2]:(p[n/2-1]+p[n/2])/2,low=list.filter(function(r){return cost(r)<mid*0.6;});
  if(low.length<=2||low.length<n/2)low.forEach(function(r){r.cheapWarn=true;});
}
function isOddNumber(r){return !!(r.cheapWarn||r.brandWarn);}
function markCheap(rows,part){
  rows.forEach(function(r){r.cheapWarn=false;r.brandWarn='';});
  if(detectSearchType(part)==='partnumber')return markNumber(rows,part);
  if(!isSafetyPart(part)||detectSearchType(part)==='partnumber'||/\bpads?\b|\bdis[ck]s?\b|shoes|sensor|switch|\bkits?\b|\bbush|\blinks?\b|hose|cable/i.test(part))return;
  var groups={};
  rows.forEach(function(r){
    if(r.isUsed||r.isGsf||r.isShop||r.isFeed||r.fit!=='match'||isDoubtful(r.fitText)||(isArmSearch(part)&&!partEnd(r.partTitle)))return;
    // "left or right" is one part that fits either side, not a pair
    var k=mirrorSide(r.partTitle)==='Both'&&!/\b(left|right|lh|rh|l|r) ?(or|\/) ?(left|right|lh|rh|l|r)\b|\bsingle\b|\bx ?1\b|\b1 ?x\b|\beither\b/i.test(r.partTitle)?'pair':'one';(groups[k]=groups[k]||[]).push(r);
  });
  function cost(r){return Number(r.totalPrice||r.price);}
  function middle(g){var p=g.map(cost).sort(function(a,b){return a-b;}),n=p.length;return n<5?0:n%2?p[(n-1)/2]:(p[n/2-1]+p[n/2])/2;} // under 5 is too few to know what is normal
  Object.keys(groups).forEach(function(k){
    var mid=middle(groups[k]),low=groups[k].filter(function(r){return cost(r)<mid*0.6;});
    if(low.length<=2)low.forEach(function(r){r.cheapWarn=true;}); // several sellers at that price means it is simply the budget price
  });
  // Two for much less than the usual price of one is often a different, smaller part. Pairs are normally a bit cheaper each, so the bar is lower.
  // Arms only: budget pairs of shocks and springs really are that cheap.
  var one=isArmSearch(part)?middle(groups.one||[]):0;
  (groups.pair||[]).forEach(function(r){if(cost(r)/2<one*0.4)r.cheapWarn=true;});
}
function orderRows(rows,mode,part,v){
  var safe=isSafetyPart(part);
  // "wishbone" on its own nearly always means the front one
  function score(r){return (titleNamesModel(r.partTitle||'',v)?0:1)+(r.fitYears?0:1);}
  function armRank(t,p){if(!isArmSearch(p))return 0;var e=partEnd(t);return e===(partEnd(p)||'Front')?0:e?6:3;}
  var out=rows.slice().sort(function(a,b){
    if(a.fit!==b.fit)return a.fit==='match'?-1:1;
    if(!!a.isUsed!==!!b.isUsed&&(mode!=='cheap'||safe))return a.isUsed?1:-1;
    // never put a brake or suspension part we doubt above one we don't, however cheap
    if(safe&&isDoubtful(a.fitText)!==isDoubtful(b.fitText))return isDoubtful(a.fitText)?1:-1;
    if(armRank(a.partTitle,part)!==armRank(b.partTitle,part))return armRank(a.partTitle,part)-armRank(b.partTitle,part);
    // a listing we warn about can be the cheapest, never the best match
    if(mode!=='cheap'&&!!a.cheapWarn!==!!b.cheapWarn)return a.cheapWarn?1:-1;
    if(mode==='top'&&isTop(a)!==isTop(b))return isTop(a)?-1:1;
    if(mode==='top'&&isTop(a)&&a.info.sold!==b.info.sold)return b.info.sold-a.info.sold;
    return (mode!=='cheap'?score(a)-score(b):0)||rowCost(a,part)-rowCost(b,part);
  });
  if(mode==='cheap')return out;
  // GSF filters keep their own order: one of each type first
  var ranked=out.filter(function(r){return r.gsfRank!==undefined&&!r.kitPart;}).sort(function(a,b){return a.gsfRank-b.gsfRank;});
  return out.map(function(r){return r.gsfRank!==undefined&&!r.kitPart?ranked.shift():r;});
}
function sortTabs(rows,mode,part,v){
  rows=rows.filter(function(r){return !r.kitPart;});
  if(!rows.some(function(r){return r.fit==='match';}))return ''; // nothing matched the car, so nothing is a "best match"
  if(rows.length<2||!canSort(part))return '';
  function tab(m,name){
    var r=orderRows(rows,m,part,v)[0],shop=(r.sup&&r.sup.n)||'eBay';
    return '<button type="button" class="sortt'+(m===mode?' on':'')+'" aria-label="'+name+' £'+Number(r.totalPrice||r.price).toFixed(2)+(r.isUsed?' used':'')+(unitText(r.partTitle,part)?' '+unitText(r.partTitle,part):'')+' from '+esc(shop)+'" aria-pressed="'+(m===mode)+'" onclick="setSort(\''+m+'\')"><span>'+name+'</span><b>£'+Number(r.totalPrice||r.price).toFixed(2)+'</b>'+(r.isUsed?'<i>used</i>':'')+(unitText(r.partTitle,part)?'<i>'+unitText(r.partTitle,part)+'</i>':'')+'<em data-shop="'+esc(shop)+'">'+(LOGOS[shop]||esc(shop))+'</em></button>';
  }
  return '<div class="sortbar"><div class="sortb" role="group" aria-label="Sort results">'+tab('best','Best match')+(rows.some(isTop)?tab('top','Top rated'):'')+tab('cheap','Cheapest')+'</div><p>'+(mode==='best'?'Listings that name your car come first.':mode==='top'?'Most sold on eBay first, from sellers with 99% or more positive feedback.':'Lowest price first.'+(rows.some(function(r){return r.isGsf;})?' GSF delivery is free over £25.':''))+'</p></div>';
}
function isDustKit(p){return /\bdust (cover|protection)/i.test(p)&&/shock|strut/i.test(p);}
function namesNoCar(title){var t=normT(title);return !VEHICLE_MAKES.some(function(m){return t.indexOf(' '+normT(m).trim()+' ')!==-1;})&&!/ (class|series|mk ?\d|golf|astra|corsa|fiesta|focus|sprinter|vito|transit) /.test(t);}
function gsfWanted(items,part,v){
  var want={},usual=usualMark(items.filter(function(r){return r.fit==='exact';}).map(function(r){return r.title;}),v);
  function add(r,numbersOnly){
    if(r.isFeed||r.isUsed||r.fit!=='exact'||!(numbersOnly?namesNoCar(r.title):titleNamesModel(r.title,v)||isFilterPart(part))||!isRelevantResult(r.title||'',part))return;
    var f=fitOf(r.title||'',part,v,r.fit);
    if(f.level!=='match'||f.doubt||oddMark(r.title,usual,v))return;
    partNumbers(r.title).forEach(function(n){(want[n]=want[n]||[]).push({title:r.title,years:f.years});});
  }
  items.forEach(function(r){add(r,false);});
  // Some cars' listings only give part numbers. With eBay's own fit check behind them, those numbers will do when nothing names the car
  if(!Object.keys(want).length)items.forEach(function(r){add(r,true);});
  return want;
}
function gsfRows(products,want,part){
  var seen={},pe=partEnd(part);
  return products.map(function(g){
    if(!(g.price>=1)||seen[g.mpn])return null;
    var brand=normT(g.brand),src=(want[g.matched]||[]).filter(function(s){
      var t=normT(s.title).replace(/ blue print /g,' blueprint ').replace(/ qh /g,' quinton hazell '),b=brand.trim(); // GSF writes Blueprint, sellers write Blue Print
      return b&&(t.indexOf(' '+b+' ')!==-1||t.indexOf(' '+b.split(' ')[0]+' ')!==-1);
    })[0];
    if(!src)return null;
    if(/water pump/i.test(part)&&!/belt|kit/i.test(part)&&/\bbelt\b/i.test(g.name))return null; // a belt kit with a pump in it costs far more
    if(/(fitting|repair|accessory|mounting) (kit|set)/i.test(g.name)&&!/fitting|repair|accessory|mounting/i.test(part))return null;
    var ge=partEnd(g.name),se=partEnd(src.title);
    if((pe&&ge&&pe!==ge)||(se&&ge&&se!==ge)||!isRelevantResult(g.name,part))return null;
    seen[g.mpn]=1;
    return {title:g.name.replace(/\s*\|\s*GSF Car Parts\s*$/i,'')+(normT(g.name).indexOf(normT(g.matched))===-1?' - '+g.matched:''),price:Number(g.price).toFixed(2),totalPrice:Number(g.price).toFixed(2),url:g.deep_link,seller:'',supplier:GSF_NAME,isUsed:false,isFeed:true,isGsf:true,gsfYears:src.years,gsfNo:g.matched,ebayTitle:src.title,del:g.delivery_cost,image:g.image_url||'',inStock:g.in_stock==1};
  }).filter(Boolean);
}
async function fetchGsfOil(part){
  var d=await (await fetch(FEEDS_URL+'/api/gsf-test?oil='+oilGrades(part)[0])).json(),small=[],big=[];
  (d.products||[]).forEach(function(g){
    var m=String(g.name).match(/(\d+(?:\.\d+)?)\s?l(?:t|tr|itre|itres)?\b/i),l=m?parseFloat(m[1]):0;
    if(!(g.price>=1)||!l||l>7||g.in_stock!=1)return;
    var r={title:g.name.replace(/\s*\|\s*GSF Car Parts\s*$/i,''),price:Number(g.price).toFixed(2),totalPrice:Number(g.price).toFixed(2),url:g.deep_link,seller:'',supplier:GSF_NAME,isUsed:false,isFeed:true,isGsf:true,isOil:true,image:g.image_url||'',inStock:true};
    (l<4?small:big).push(r);
  });
  return small.slice(0,3).concat(big.slice(0,3));
}
// GSF sells service filters one by one, so a service kit search also looks up its oil, air and cabin filters
function isServiceKit(p){return /\b(service|filter) (kit|parts|set)|full service/i.test(p)&&!/gearbox|transmission|brake|caliper|carb|injector|clutch/i.test(p);}
// How many types of oil filter this car can take, so full kits can carry a warning
var kitOilTypes=0,KIT_NOTE='Kits come with different oil filters. Ask the seller to check your reg before you buy';
async function fetchGsfFilters(v){
  kitOilTypes=0;
  var got=await Promise.all(['Oil Filter','Air Filter','Cabin Filter'].map(async function(f){
    try{
      var d=await (await fetch(WORKER_URL+'/ebay?part='+encodeURIComponent(f)+'&vehicle='+encodeURIComponent(v.name||[v.year,v.make,v.model].join(' '))+'&type=name&brands='+encodeURIComponent(gsfBrands(f)[0]+'|'+gsfBrands(f).slice(1).join(', ')))).json();
      var listed=(d.items||[]).concat((d.fitTitles||[]).map(function(t){return {title:t,fit:'exact'};}));
      if(f==='Oil Filter')kitOilTypes=filterTypes(listed,f,v).count;
      var rows=(await fetchGsf(f,v,listed)).filter(function(r){return r.inStock;});
      return rows.filter(function(r,i){return i===0||r.typeLead;}).slice(0,4).map(function(r,i){r.kitPart=f;r.kitMore=i>0;return r;});
    }catch(e){return [];}
  }));
  return got[0].concat(got[1],got[2]);
}
function plainNumber(x){return String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'');}
function titleHasNumber(title,num){var n=plainNumber(num);return n.length>3&&plainNumber(title).indexOf(n)!==-1;}
async function fetchGsfNumber(part){
  var n=plainNumber(part),seen={};
  var d=await (await fetch(FEEDS_URL+'/api/gsf-test?mpn='+encodeURIComponent(n))).json();
  return (d.products||[]).filter(function(g){if(!(g.price>=1)||seen[g.mpn])return false;seen[g.mpn]=1;return true;}).map(function(g){
    return {title:g.name.replace(/\s*\|\s*GSF Car Parts\s*$/i,'')+(titleHasNumber(g.name,n)?'':' - '+g.matched),price:Number(g.price).toFixed(2),totalPrice:Number(g.price).toFixed(2),url:g.deep_link,seller:'',supplier:GSF_NAME,isUsed:false,isFeed:true,isGsf:true,isNumber:true,brand:g.brand||'',gsfNo:g.matched,image:g.image_url||'',inStock:g.in_stock==1};
  }).sort(function(x,y){return (y.inStock-x.inStock)||(x.price-y.price);}).slice(0,6);
}
async function fetchGsf(part,v,mainItems){
  try{
    if(isServiceKit(part))return await fetchGsfFilters(v);
    if(isOilPart(part))return await fetchGsfOil(part);
    if(detectSearchType(part)==='partnumber')return await fetchGsfNumber(part);
    if(isUniversalPart(part))return [];
    var want=gsfWanted(mainItems,part,v),nums=Object.keys(want).slice(0,250),out=[];
    var packs=[];for(var i=0;i<nums.length;i+=25)packs.push(nums.slice(i,i+25));
    (await Promise.all(packs.map(function(p){return fetch(FEEDS_URL+'/api/gsf-test?mpn='+encodeURIComponent(p.join(','))).then(function(r){return r.json();}).catch(function(){return {};});}))).forEach(function(d){out=out.concat(d.products||[]);});
    if(isFilterPart(part))return gsfByType(gsfRows(out,want,part),filterTypes(mainItems,part,v));
    return gsfRows(out,want,part).sort(function(x,y){return (y.inStock-x.inStock)||(x.price-y.price);}).slice(0,6);
  }catch(e){return [];}
}
// My Motor World and Demon Tweeks: the same rule as GSF. A part only shows when its maker and number match an eBay listing for this car.
function isTrade(r){return !!(r.isGsf||r.isShop);}
function shopDelivery(shop,price,del){return shop==='My Motor World'?(price>45?0:3.95):Number(del)||0;}
function shopRow(r,shop){
  var side=mirrorSide(r.ebayTitle||''),add=[],cost=shopDelivery(shop,Number(r.price),r.del);
  // these shops rarely say front, rear, left or right, so take it from the eBay listing with the same number
  if(r.ebayTitle&&!partEnd(r.title)&&partEnd(r.ebayTitle))add.push(partEnd(r.ebayTitle));
  if(r.ebayTitle&&side&&side!=='Both'&&!mirrorSide(r.title))add.push(side);
  if(add.length)r.title+=' - '+add.join(' ');
  r.supplier=shop;r.isGsf=false;r.isShop=true;r.deliveryCost=cost.toFixed(2);r.totalPrice=(Number(r.price)+cost).toFixed(2);
  return r;
}
async function fetchShops(part,v,mainItems){
  try{
    if(isServiceKit(part)||isOilPart(part)||isTyreSearch(part)||isUniversalPart(part))return [];
    var byNumber=detectSearchType(part)==='partnumber',want=byNumber?{}:gsfWanted(mainItems,part,v),nums=byNumber?[plainNumber(part)]:Object.keys(want).slice(0,270),packs=[],by={},out=[];
    for(var i=0;i<nums.length;i+=90)packs.push(nums.slice(i,i+90));
    (await Promise.all(packs.map(function(p){return fetch(FEEDS_URL+'/api/shops?mpn='+encodeURIComponent(p.join(','))).then(function(r){return r.json();}).catch(function(){return {};});}))).forEach(function(d){
      (d.products||[]).forEach(function(g){if(g.in_stock!=1||!(g.price>=1)||!/^https:\/\/www\.awin1\.com\//.test(g.deep_link||''))return;g.mpn=g.deep_link;(by[g.shop]=by[g.shop]||[]).push(g);});
    });
    var types=!byNumber&&isFilterPart(part)?filterTypes(mainItems,part,v):null;
    Object.keys(by).forEach(function(shop){
      var rows=byNumber?by[shop].map(function(g){return {title:g.name+(titleHasNumber(g.name,g.matched)?'':' - '+g.matched),price:Number(g.price).toFixed(2),url:g.deep_link,seller:'',isUsed:false,isFeed:true,isNumber:true,brand:g.brand||'',gsfNo:g.matched,del:g.delivery_cost,image:g.image_url||'',inStock:true};}):gsfRows(by[shop],want,part);
      if(types){rows=gsfByType(rows,types);rows.forEach(function(r){delete r.gsfRank;delete r.typeLead;});}
      out=out.concat(rows.map(function(r){return shopRow(r,shop);}).sort(function(x,y){return x.totalPrice-y.totalPrice;}).slice(0,6));
    });
    return out;
  }catch(e){return [];}
}
async function fetchTrade(part,v,mainItems){var g=await Promise.all([fetchGsf(part,v,mainItems),fetchShops(part,v,mainItems)]);return g[0].concat(g[1]);}
var CATALOG = [
  {k:'brakes',n:'Brakes',t:'Brakes',i:'🛑',g:[
    ['Pads and discs',['Front Brake Pads','Rear Brake Pads','Front Brake Discs','Rear Brake Discs','Brake Pad Wear Sensor','Brake Pad Fitting Kit','Brake Backing Plate']],
    ['Calipers and hoses',['Front Brake Caliper','Rear Brake Caliper','Brake Caliper Repair Kit','Brake Caliper Carrier','Brake Hose','Brake Master Cylinder','Brake Servo','Brake Fluid']],
    ['Drums and handbrake',['Brake Shoes','Brake Drum','Wheel Cylinder','Handbrake Cable']],
    ['ABS and switches',['ABS Sensor','ABS Ring','ABS Pump','Brake Light Switch']]]},
  {k:'suspension',n:'Suspension',t:'Suspension and steering',i:'🚗',g:[
    ['Shock absorbers',['Front Shock Absorber','Rear Shock Absorber','Strut Mount','Shock Absorber Dust Cover Kit']],
    ['Springs',['Front Coil Spring','Rear Coil Spring']],
    ['Arms, links and bushes',['Front Wishbone','Rear Suspension Arm','Ball Joint','Wishbone Bush','Anti Roll Bar Link','Anti Roll Bar Bush','Rear Axle Bush']],
    ['Wheel bearings',['Front Wheel Bearing','Rear Wheel Bearing']],
    ['Steering',['Track Rod End','Inner Track Rod','Steering Rack','Steering Rack Boot','Power Steering Pump','Power Steering Fluid']]]},
  {k:'engine',n:'Engine',t:'Engine',i:'🔧',g:[
    ['Belts and chains',['Timing Belt Kit','Timing Chain Kit','Auxiliary Belt','Auxiliary Belt Tensioner','Crankshaft Pulley']],
    ['Cooling',['Water Pump','Thermostat','Radiator','Radiator Fan','Coolant Hose','Expansion Tank','Expansion Tank Cap','Oil Cooler']],
    ['Gaskets and mounts',['Head Gasket','Rocker Cover Gasket','Sump','Crankshaft Seal','Engine Mount','Gearbox Mount']],
    ['Ignition and sensors',['Ignition Coil','Crankshaft Sensor','Camshaft Sensor','Coolant Temperature Sensor','MAP Sensor','Knock Sensor','Oil Pressure Switch']],
    ['Fuel, air and turbo',['Fuel Pump','Fuel Injector','Throttle Body','Air Flow Meter','Turbocharger','Turbo Hose','Intercooler']]]},
  {k:'service',n:'Service',t:'Service parts',i:'🔧',g:[
    ['Filters',['Service Kit','Oil Filter','Air Filter','Cabin Filter','Fuel Filter']],
    ['Plugs and oil',['Spark Plugs','Glow Plugs','Sump Plug','Engine Oil 5W-30','Engine Oil 5W-40']]]},
  {k:'clutch',n:'Clutch',t:'Clutch, gearbox and driveshafts',i:'⚙️',g:[
    ['Clutch',['Clutch Kit','Clutch Plate','Dual Mass Flywheel','Clutch Slave Cylinder','Clutch Master Cylinder','Clutch Release Bearing','Clutch Cable']],
    ['Gearbox',['Gearbox Mount','Automatic Gearbox Filter','Gear Linkage']],
    ['Driveshafts',['Driveshaft','CV Joint','CV Boot Kit','Driveshaft Seal']]]},
  {k:'exhaust',n:'Exhaust',t:'Exhaust and emissions',i:'💨',g:[
    ['Exhaust',['Catalytic Converter','DPF Filter','Exhaust Front Pipe','Centre Silencer','Rear Silencer','Flexi Pipe','Exhaust Manifold']],
    ['Fittings',['Exhaust Gasket','Exhaust Clamp','Exhaust Mount']],
    ['Emissions',['Lambda Sensor','EGR Valve','EGR Cooler','DPF Pressure Sensor']]]},
  {k:'electrical',n:'Electrical',t:'Electrical',i:'🔋',g:[
    ['Starting and charging',['Car Battery','Alternator','Starter Motor']],
    ['Windows and locks',['Window Regulator','Window Switch','Door Lock Actuator','Ignition Switch']],
    ['Sensors and controls',['Parking Sensor','Indicator Stalk','Horn','Tyre Pressure Sensor']]]},
  {k:'aircon',n:'Air Con',t:'Air con and heating',i:'❄️',g:[
    ['Air con',['Air Con Compressor','Air Con Condenser','Air Con Pressure Switch','Cabin Filter']],
    ['Heating',['Heater Matrix','Heater Blower Motor','Heater Resistor']]]},
  {k:'body',n:'Body',t:'Body',i:'🚙',g:[
    ['Mirrors',['Door Mirror','Mirror Glass','Mirror Cover']],
    ['Panels',['Front Bumper','Rear Bumper','Bonnet','Front Wing','Front Grille','Wheel Arch Liner','Engine Undertray']],
    ['Doors and boot',['Door Handle','Boot Struts','Door Check Strap','Boot Lock']],
    ['Outside extras',['Mud Flaps','Wheel Trims','Towbar']]]},
  {k:'oils',n:'Oils',t:'Oils and fluids',i:'💧',g:[
    ['Engine oil',['Engine Oil 0W-20','Engine Oil 0W-30','Engine Oil 5W-30','Engine Oil 5W-40','Engine Oil 10W-40']],
    ['Other fluids',['Coolant Antifreeze','Brake Fluid','Power Steering Fluid']]]},
  {k:'wipers',n:'Wipers',t:'Wipers and washers',i:'🔵',g:[
    ['Wipers',['Front Wiper Blades','Rear Wiper Blade','Front Wiper Arm','Rear Wiper Arm','Wiper Motor','Wiper Linkage']],
    ['Washers',['Washer Pump','Washer Jet','Washer Bottle']]]},
  {k:'lights',n:'Lights',t:'Lights and bulbs',i:'💡',g:[
    ['Light units',['Headlight','Rear Light','Front Fog Light','Side Indicator','Number Plate Light']],
    ['Bulbs',['Headlight Bulb H7','Headlight Bulb H4','Headlight Bulb H1','Headlight Bulb H11','Fog Light Bulb','Brake Light Bulb','Indicator Bulb']]]}
];
var PARTS = [];
CATALOG.forEach(function(c){c.g.forEach(function(g){g[1].forEach(function(n){
  if(!PARTS.some(function(p){return p.n===n;}))PARTS.push({n:n,c:c.n,i:c.i});
});});});
var WRONG_NOUNS = [
  'pedal','hose','gasket','seal','sealing ring','clip','retaining',
  'cover','trim','surround','mount','mounting','bracket','bush','bushing',
  'tool','spanner','wrench','socket','washer','shim','pin','cap',
  'bulb','holder','lead','wire','connector','sensor','switch','stopper',
  'brush','squeegee','scraper','sticker','decal','badge','keyring',
  'manual','brochure','poster','toy','scale model','model car','model kit','diecast','rc ',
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
// The trade has several names for the same part. Both the search and the title are put into one wording before they are compared.
var SAME=[[/\bside (repeater|marker)( indicator)?( lights?| lamps?)?\b/gi,'side indicator'],[/\bmufflers?( silencer)?\b/gi,'silencer'],[/\b(hydraulic )?filter( kit| set)?,? ?automatic (transmission|gearbox)\b|\bauto(matic)? (hydraulic )?(transmission|gearbox)( gearbox)? (hydraulic |oil |fluid |pan |sump )*filter\b/gi,'automatic gearbox filter'],[/\b(heat exchanger,? ?interior heating|heater (radiator|core)|interior heating heat exchanger)\b/gi,'heater matrix'],[/\b(interior|cabin|hvac) blower\b(?! ?(fan |motor )*resist)( ?fan)?( ?motor)?/gi,'heater blower motor'],[/\bheater fan motor\b(?! ?(fan |blower )*resist)/gi,'heater blower motor'],[/\b(exhaust )?catalysts?\b|\bcat(alytic)? converters?\b/gi,'catalytic converter'],[/\bdust (cover|protection) (bump ?stops? )?(repair )?kits?\b|\bshock absorber (protective |dust )?(cover|cap)s?\/(rubber )?(boot|bellow)s?\b/gi,'shock absorber dust cover kit'],[/\b(suspension |shock absorber )?top (strut )?mount(ing)?s?\b|\bstrut (support )?(top )?(mount(ing)?s?|bearing)\b|\bshock absorber mount(ing)?s?\b/gi,'strut mount'],[/\b(trailing arm|axle beam|rear axle|axle) (mount(ing)? |beam )?bush(es|ings?)?\b/gi,'axle bush'],[/\b(radiator|coolant|water) (coolant )?(hose|pipe)s?\b/gi,'coolant hose'],[/\b(diesel )?particulate filter\b/gi,'dpf filter'],[/\bexhaust (rubber )?(hanger|mount(ing)?|rubber)s?( holder)?( system)?\b/gi,'exhaust mount'],[/\b((engine )?oil (pan )?drain )?sump (oil )?(drain )?plugs?( (screw|bolt|nut))*( ?(&|and|with|\+) ?washer)?\b|\boil (pan )?drain plugs?( (screw|bolt|nut))*\b/gi,'sump plug'],[/\bbrake booster\b/gi,'brake servo'],[/\b(turn signal|steering column|indicator) (stalk|switch|lever)( switch)?\b/gi,'indicator stalk'],[/\b(front pipe|down ?pipe|link pipe)\b/gi,'front pipe'],[/\bdoor (lock|latch) (mechanism|actuator|motor|solenoid|module|catch|latch)\b/gi,'door lock actuator'],[/\b(tailgate|boot ?lid|boot) (door )?(lock|latch|catch)\b/gi,'boot lock'],[/\b(heater |blower )?(fan )?(blower )?(motor )?(fan )?resist[oe]rs?\b/gi,'heater resistor'],[/\b(side|wing) (indicator|repeater|marker)s?( lamp| light)?s?\b|\bindicator repeater\b/gi,'siderepeater'],
  [/\b(tie|track)[ -]?rods?\b/gi,'track rod'],[/\b(stabili[sz]er|sway ?bar|anti[ -]?roll ?bar|arb)[ -]*(drop )?(links?|link rods?|rods?\/struts?)\b|\bdrop links?\b/gi,'anti roll bar link'],
  [/\b(stabili[sz]er|sway ?bar|arb)[ -]*bush/gi,'anti roll bar bush'],[/\bdrive ?shafts?\b/gi,'driveshaft'],[/\b(a\/c|ac|air[ -]?con|aircon|air conditioning)\b/gi,'air con'],
  [/\b(track )?control ?(arm)? ?[\/-] ?trailing arms?\b/gi,'control arm'],[/\b(control|suspension|track control) arms?\b/gi,'control arm wishbone'],[/\bwishbones?\b/gi,'wishbone control arm'],[/\b(splash|dust) (shield|panel|guard|plate)s?\b|\bback ?plates?\b/gi,'backing plate'],
  [/\b(cv )?(boot|gaiter)s?\b/gi,'$&  boot'],[/\b(mass )?air ?flow (mass )?(sensor|meter)s?\b|\bmaf( sensor)?\b|\bair mass (sensor|meter)\b/gi,'air flow meter'],[/\b(o2|oxygen|lambda) (sensor|probe)s?\b/gi,'lambda sensor'],
  [/\bcrank(shaft)?( position)? sensor/gi,'crankshaft sensor'],[/\bcam(shaft)?( position)? sensor/gi,'camshaft sensor'],[/\b(tail ?light|rear lamp|rear tail light|tail lamp)s?\b/gi,'rear light'],[/\b(bulb[ -])?head ?(lamp|light)s?\b/gi,'headlight'],
  [/\bfog ?lamps?\b|\bfoglights?\b/gi,'fog light'],[/\b(number|licen[cs]e) plate (light|lamp)s?\b/gi,'number plate light'],[/\b(tailgate|boot ?lid|boot) (gas )?(struts?|springs?|supports?)\b/gi,'boot struts'],[/\bbonnet (gas )?(struts?|springs?|supports?)\b/gi,'bonnet struts'],
  [/\b(blower|heater) (blower |fan )?(motor|fan)\b/gi,'heater blower motor'],[/\b(coil pack|ignition coil pack)s?\b/gi,'ignition coil'],[/\b(cylinder )?head gasket/gi,'head gasket'],[/\b(cam|valve|rocker) cover gasket/gi,'rocker cover gasket'],
  [/\bturbos?\b(?= (hose|pipe|boost))|\bboost (hose|pipe)\b|\bintercooler (hose|pipe)\b/gi,'turbo hose'],[/\b(aux|auxiliary|v[- ]?ribbed|serpentine|fan|drive|alternator) belts?\b/gi,'auxiliary belt'],[/\b(coolant|header) (expansion |header )?tank\b/gi,'expansion tank'],
  [/\bcoolant (temp|temperature) (sensor|sender|switch)\b|\bwater temp(erature)? sensor\b/gi,'coolant temperature sensor'],[/\b(front|centre|center|middle) (exhaust )?(box|silencer)\b/gi,'$1 silencer'],[/\bcent(er|re)|\bmiddle\b/gi,'centre'],[/\btow ?bars?\b/gi,'towbar'],[/\bmud ?flaps?\b|\bmud ?guards?\b/gi,'mud flaps'],
  [/\b(wheel arch|inner wing|arch) (inner )?(liner|lining|splash ?guard|cover)s?\b/gi,'wheel arch liner'],[/\b(engine )?under ?(tray|cover|shield)s?\b|\bsplash ?tray\b/gi,'engine undertray'],[/\b(wheel trims?|hub ?caps?)([ \/]*(covers?|hub ?caps?|wheel trims?))*\b/gi,'wheel trims'],[/\bhand ?brake\b|\bparking brake\b/gi,'handbrake'],
  [/\b(tpms|tyre pressure)( monitor(ing)?)?( system)?( valve)?( sensor)?s?\b/gi,'tyre pressure sensor'],[/\bpdc\b/gi,'parking sensor'],[/\bturbo\b(?! hose)/gi,'turbocharger'],[/\bscreen ?wash\b/gi,'screenwash'],[/\bwasher (bottle|tank|reservoir)\b/gi,'washer bottle'],[/\bwasher (jet|nozzle)s?\b/gi,'washer jet']];
function sameWords(t){return SAME.reduce(function(s,r){return s.replace(r[0],r[1]);},String(t||''));}
// Little bits that name the part you searched for but aren't it: [search, titles to hide]
var BITS=[[/exhaust front pipe/i,/\bflexi(ble)?\b|\bconnector\b/i],[/headlight$/i,/\bbase\b|\blhd\b/i],[/wiper linkage/i,/\blhd\b/i],[/mount\b/i,/\bbolts?\b|\binserts?\b|\bscrews?\b|\btool\b|\bbracket\b/i],[/lambda sensor/i,/\b(fooler|elbow|spacer|socket|tool|adapter|extender)\b/i],[/turbocharger/i,/\b(fitting|converter|cartridge|core|chra|actuator|gasket|hose|pipe|vane|wheel|solenoid|repair|rebuild|vacuum|boost|elbow|muffler|oil (feed|line)|bolts?|studs?)\b/i],
  [/steering rack/i,/\b(nuts?|bush(es)?|clamp|bolts?|mounts?|seals?|repair|ends?|arm)\b/i],[/power steering pump/i,/\b(pulley|seal|repair|hose|pipe|belt|bracket|reservoir)\b/i],[/caliper carrier/i,/\b(bolts?|pins?|sliders?|clips?)\b/i],[/brake hose/i,/\b(banjo|bolts?|clips?|bracket|clamp)\b/i],[/brake shoes/i,/\b(springs?|accessory|fitting|adjuster)\b/i],[/brake servo/i,/\b(sensor|hose|pipe|valve|pump)\b/i],[/fluid$/i,/\b(reservoir|tank|cap|clamps?|sensor|tester|hose|bleed\w*)\b/i],[/gearbox oil/i,/\b(sump|pan|seal|filter|cooler|pump|plug|gasket)\b/i],[/adblue/i,/\b(caps?|tank|pump|injector|sensor|heater|funnel|filter)\b/i],[/screenwash/i,/\b(sensor|pump|jet|bottle tank|reservoir)\b/i],[/axle bush/i,/stabili[sz]er|anti[ -]?roll/i],[/ball joint/i,/\b(bolts?|nuts?|splitter|tool|boot|m\d+x[\d.]+)\b/i],
  [/undertray|wheel arch liner/i,/\b(fitting|clips?|clamps?|screws?|bolts?|fixings?|fasteners?|torx|rivets?)\b/i],[/exhaust manifold/i,/\b(studs?|nuts?|bolts?|gasket|wrap|sensor)\b/i],[/sump plug/i,/\b(inc|key|tool|repair)\b|\bpan (with|inc)/i],[/service kit/i,/\b(dellorto|weber|dcoe|dgas|carb\w*|caliper|injector|gearbox)\b/i],[/wiper linkage/i,/\brepair\b/i],[/coolant hose/i,/\bflange\b/i],[/radiator fan/i,/\buniversal\b|\bcontroller\b/i],[/caliper$/i,/\b(servo|paint|covers?|repair|seals?|pistons?|sliders?|slide|pins?|bolts?|carrier|bracket|bleed|nipple|spring|clips?|tool|wind|decals?|stickers?|guide|kits?|rebuild|refurb kit|overhaul)\b/i],
  [/ignition coil$/i,/\b(grommet|connector|plug|lead|removal|puller|repair|bolts?|boots?|wiring|loom|harness)\b/i],[/inner track rod/i,/\bends?\b|\bboot\b|\btool\b/i],[/track rod end/i,/\bboot\b|\btool\b|\bsplitter\b|\bnuts?\b/i],
  [/^driveshaft$/i,/\b(tripod|hub|bellows?|seal|boot|bolts?|nuts?|gaiter|joint|clips?|bearing|tool|ring|flange|circlip|damper)\b/i],[/cv joint/i,/\bbolts?\b|\bbellows?\b|\b(boot|gaiter)\b(?!.*joint)|\bgrease\b|\bclips?\b/i],[/^radiator$/i,/\b(intercooler|fan|hose|cap|mount|bracket|bush|support|grille|panel|deflector|sensor|switch|pipe|plug|cowl|shroud|bung|sealant|leak|flush|heater)\b/i],
  [/intercooler$/i,/\b(hose|pipe|seal|clip|mount|bracket|gasket|o ?ring)\b/i],[/condenser/i,/\b(fan|pipe|seal|bracket)\b/i],[/air con compressor/i,/\b(clutch|pulley|valve|seal|oil|belt|bearing|coil)\b/i],[/window regulator/i,/\b(gears?|clips?|repair|rollers?|sliders?|switch|button)\b/i],
  [/window switch/i,/\b(cover|caps?|buttons?|trim|repair)\b/i],[/throttle body/i,/\b(gasket|cleaner|repair|gears?|motor|spacer|adapter)\b/i],[/egr valve/i,/\b(solenoid|vacuum|gasket|cleaner|blank(ing)?|delete|cooler|pipe|seal|removal|repair)\b/i],[/egr cooler/i,/\b(gasket|bypass|delete|blank(ing)?|seal|hose|pipe)\b/i],
  [/^sump$/i,/\b(baffle|automatic|plug|gasket|seal|washer|bolts?|guard|sensor|pump|sealant|tool|repair)\b/i],[/door handle/i,/\b(frame|covers?|bowls?|protect\w*|caps?|repair|cable|spring|trim|carrier|film|sticker|microswitch|seal|gasket)\b/i],[/^headlight$/i,/\b(bulbs?|ballast|module|bracket|covers?|lens|repair|switch|washer|tabs?|restor\w*|film|adjust\w*|motor|ecu|control|protect\w*|eyebrows?|led strip|housing|seal|cap)\b/i],
  [/^rear light$/i,/\b(fog|bolts?|third|high level|high lever|bulbs?|holder|tint|film|switch|seal|gasket|cover|bung|guard|wiring|reflector|brake pads?)\b/i],[/fog light$/i,/\b(bulbs?|grille?s?|cover|surround|trim|bezel|switch|bracket|wiring|loom|harness|film)\b/i],[/boot struts|bonnet struts/i,/\b(pins?|clips?|ball|brackets?)\b/i],[/wiper motor/i,/\b(gear|cover|cap|repair|grommet)\b/i],
  [/wiper arm/i,/\b(spoilers?|film|foil|design|bellow|rubber|caps?|covers?|nuts?|puller|removal|motor|blades? only)\b/i],[/^bonnet$/i,/\b(guard|struts?|catch|latch|cable|badge|bra|lifter|lifters|deflector|seal|hinges?|release|stay|rod|vents?|insulation|liner|protector|pins?|lock|grille|emblem|scoop|sticker|mount|handle|lever|clips?|trim|gas|support|rubber|wrap)\b/i],
  [/front wing$/i,/\b(mirror|liner|splash|bracket|badge|trim|indicator|repeater|bolts?|clips?|arch|moulding|decals?|protector|vents?|grille|seal|support|sticker|cover|repair)\b/i],[/grille$/i,/\b(badge|clips?|emblem|bracket|sticker|speaker|shutter|motor|heater|fog)\b/i],[/mirror cover/i,/\b(glass|complete|heated|electric)\b/i],
  [/alternator$/i,/\b(studs?|pulley|belt|regulator|brushes?|bracket|bolts?|bearings?|repair|rectifier|diode|cable|plug|tool)\b/i],[/starter motor/i,/\b(solenoid|brushes?|bolts?|repair|relay|button|bendix|gear)\b/i],[/fuel pump/i,/\b(loom|wiring|rubber|control|pump parts|pump filter|union|micron|relay|seal|gasket|o ?ring|ring|tool|bolts?|strainer|follower|cam|fuse|clips?|cover|repair|module only|connector)\b/i],
  [/fuel injector/i,/\b(kit|seals?|washers?|cleaner|clamps?|bolts?|puller|removal|tool|o ?rings?|leak|pipe|connector|repair|clips?|line|return)\b/i],[/auxiliary belt$/i,/\b(tensioner|pulley|idler|tool|cover)\b/i],[/oil cooler/i,/\b(reflector|housing|hose|pipe|seal|gasket|o ?ring)\b/i],[/water pump/i,/\b(pump drive belt|gasket only|washer|bolts?|tool)\b/i],[/heater matrix/i,/\b(pipes?|hose|seal|o ?rings?|clamps?|cover|repair)\b/i],[/wheel hub/i,/\b(caps?|covers?|trims?|centre|spacers?|rings?|nuts?|bolts?|puller|tool|locating)\b/i],
  [/towbar/i,/\b(cover|lock|bike|carrier|sticker|cap|tow ?ball|bolts?|bumper|protector|module|socket|plug)\b/i],[/(wishbone|control arm)( wishbone)?( control arm)?$/i,/\b(bush(es|ings?)?|bolts?|tool|bracket|spreader|ball joint only|camber)\b/i],[/parking sensor/i,/\b(holders?|rings?|brackets?|clips?|retainers?|wiring|loom|harness|module|caps?|trim|connector|control)\b/i],
  [/brake light switch/i,/\bconnector\b/i],[/handbrake cable/i,/\b(clip|gaiter|repair|bracket|bracket)\b/i],[/expansion tank$/i,/\b(caps?|hose|pipe|sensor|bolt|clip|grommet)\b/i],[/expansion tank cap/i,/\bhose\b/i],[/washer pump/i,/\bgrommets?\b(?!.*pump)|\bpressure\b/i],[/tyre pressure sensor/i,/\b(gauge|tool|inflator|caps?)\b/i]];
function partKey(p){return sameWords(String(p||'').toLowerCase()).toLowerCase().replace(/s\b/g,'').replace(/\s+/g,' ').trim();}
// "Brake caliper" counts too, not only "Front brake caliper"
function isListedPart(p){var k=partKey(p);return PARTS.some(function(x){x.key=x.key||partKey(x.n);return x.key===k||x.key.replace(/^(front|rear) /,'')===k;});}
// The cheapest listings for these parts are mostly bolts and bits, so ask for a longer list to check
var ASK={'clutch release bearing':'Release Bearing','heater matrix':'Heat Exchanger Interior Heating','heater blower motor':'Heater Fan Motor','boot struts':'Tailgate Boot Struts','catalytic converter':'Exhaust Catalytic Converter','front coil spring':'Front Suspension Coil Spring','exhaust mount':'Exhaust Rubber Mount','engine undertray':'Under Engine Cover','headlight':'Headlight Headlamp Unit','exhaust front pipe':'Exhaust Link Pipe','flexi pipe':'Exhaust Flexi Repair Pipe','side indicator':'Side Repeater Light','door handle':'Exterior Door Handle','washer bottle':'Windscreen Washer Tank','automatic gearbox filter':'Automatic Transmission Filter Kit','abs pump':'ABS Pump Modulator','wiper linkage':'Windscreen Wiper Linkage Mechanism','front wiper arm':'Windscreen Wiper Arm Front'};
// eBay files "wishbone" on its own under ball joints. "Control Arm Wishbone" finds the arms themselves
function isArmSearch(p){return /\b(wishbones?|(control|suspension) arms?)$/i.test(String(p||'').trim())&&!/trailing/i.test(p);}
function askFor(part){
  if(isArmSearch(part))return String(part).trim().replace(/\b(wishbones?|(track )?control arms?|suspension arms?)$/i,'Control Arm Wishbone').replace(/(control arm) (control arm)/i,'$1');
  // eBay needs these spelled out, or it looks in the wrong section
  var q=String(part).trim();
  if(/\bwishbone bush(es)?$/i.test(q))return q.replace(/wishbone bush(es)?$/i,'Control Arm Bush');
  if(/^expansion (tank|bottle)$/i.test(q))return 'Coolant Expansion Tank';
  return ASK[q.toLowerCase()]||part;
}
// Sellers and shops use two names for these, so both are searched and joined together
var TWO_NAMES=/^(clutch release bearing|heater matrix|heater blower motor|boot struts|catalytic converter|exhaust front pipe|flexi pipe|side indicator|door handle|washer bottle|automatic gearbox filter|abs pump|wiper linkage|front wiper arm|engine undertray)$/i;
async function askEbay(url,part){
  function get(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json();});}
  if(!TWO_NAMES.test(String(part).trim())||/type=partnumber/.test(url))return get(url);
  var both=await Promise.all([url,url.replace('part='+encodeURIComponent(askFor(part)),'part='+encodeURIComponent(part))].map(function(u){return get(u).catch(function(){return null;});}));
  if(!both[0]&&!both[1])throw 0;
  var seen={},d=both[0]||both[1],items=[],titles=[];
  both.forEach(function(b){if(!b)return;(b.items||[]).forEach(function(x){var id=(String(x.url).match(/\/itm\/(?:[^\/?]+\/)?(\d+)/)||[])[1]||x.url;if(seen[id])return;seen[id]=1;items.push(x);});titles=titles.concat(b.fitTitles||[]);});
  d.items=items;d.fitTitles=titles;return d;
}
// Fluids and bulbs go by type, not by car, so they are searched without the car
function skipCar(part){return isListedPart(part)&&isUniversalPart(part)&&!isOilPart(part);}
function hasBits(part){return isListedPart(part);} // always check the longer list, not just the 12 cheapest
// The electric handbrake motor on its own is not a caliper. "Caliper with motor" still is
function isCaliperMotor(title){return /\bmotors?\b|\bactuator\b/i.test(String(title||'').replace(/(\b(with|without|w\/o?|inc(l|luding)?|no|plus|and)\b|&|\+)\.?\s*([\w-]+\s+){0,3}(motors?|actuator)\b/gi,' '));}
// More bits found by checking every part on the site (Dec 2026). "Flywheel with bolts" is still a flywheel, so extras after with, + or & are taken out first
var BITS2=[[/^radiator$/i,/\b(air (vent )?duct|scoop|intake duct)\b/i],[/^headlight$/i,/\bwishbone\b|\bcontrol arm\b|\bother parts\b/i],[/^turbocharger$/i,/\bactuators\b|\bhousing\b|\bmanifold\b|\bassembly kit\b|\bservo ?motor\b|\belectric turbine\b|\b12 ?v\b/i],[/^ignition coil$/i,/\brubbers?\b/i],[/wishbone$/i,/\bball joints? for (the )?(control|wishbone|track|suspension|lower)/i],[/^air filter$/i,/\b(cabin|pollen|interior|passenger compartment)\b|\ba\/?c (air )?filter\b|\bair ?con/i],[/^alternator$/i,/\balternator,? (over-?run(ning)? )?(free-?wheel|pulley|clutch|belt|regulator|brush(es)?|bracket|bearing)\b|\bfree-?wheel (clutch|pulley) (for|fits)\b/i],[/^headlight$/i,/\blevell?ing (actuator|control|sensor|switch|adjuster)\b/i],[/^spark plugs?$/i,/\b(sxs|nsc ?50|cb ?\d{3}\w?|motor ?cycle|motor ?bike|scooter|quad bike|mower|chainsaw|strimmer)\b/i],[/^radiator$/i,/\bcondenser\b/i],[/wheel bearing$/i,/\bcirclips?\b/i],[/steering rack$/i,/\b(thrust|pressure) piece\b/i],[/suspension arm$/i,/\bfitting kit\b|\bmounting(s| kit)\b/i],[/coil spring$/i,/\b(supports?|seats?|pads?|cap|isolator|compressor)\b/i],[/^abs ring$/i,/\bbearing\b/i],[/flexi pipe$/i,/\bbrakes?\b|\bshower\b|\btap\b/i],[/door lock actuator$/i,/\b(tailgate|liftgate|boot|trunk|bonnet)\b/i],[/window switch$/i,/\blogo\b/i],[/rocker cover gasket$/i,/\bsealant\b/i],[/side indicator$/i,/\b(bulbs?|smd|580|581|501|w5w|py21w|p21)\b/i],[/crankshaft pulley$/i,/\b(bolts?|screws?|tool|seal)\b/i],[/flywheel$/i,/\b(bolts?|screws?|tool)\b/i],[/clutch master cylinder$/i,/\b(tube|pipe|hose|repair|seals?|pedal)\b/i],[/brake master cylinder$/i,/\bexpansion tank\b|\b(repair|seals?)\b|^\W*(\w+ ){0,2}reservoir\b/i],[/brake servo$/i,/\b(wiring|loom|harness|repair)\b/i],
  [/cv joint$/i,/\b(nuts?|circlip|snap ring)\b/i],[/thermostat$/i,/\bflange\b/i],[/water pump$/i,/\baux(il+iary|illary)?\b|\badditional\b/i],[/oil cooler$/i,/\b(transmission|gear ?box)\b/i],[/wiper blades?$/i,/\brefills?\b/i],[/fuel pump$/i,/\bhand\b|\btappet\b|\bpump ?ball\b|\buniversal\b|\bcarburett?or\b/i],[/turbo hose$/i,/\b(clamps?|banjo|bolts?|grease|oil)\b/i],
  [/exhaust front pipe$/i,/\bcent(re|er) exhaust\b|\bpipe cent(re|er)\b/i],[/centre silencer$/i,/\bno silencer\b/i],[/front wing$/i,/\b(inner|spacer|rings?)\b/i],[/power steering pump$/i,/\bguide plate\b/i],[/radiator fan$/i,/\bfan clutch\b|\bviscous\b|\b(control (module|unit)|resistor|relay)\b/i],[/axle bush$/i,/\bfront\b/i],[/fuel injector$/i,/\bdecouplers?\b/i],
  [/throttle body$/i,/\bbolts?\b/i],[/turbocharger$/i,/\b(diverter|dump) valve\b/i],[/sump plug$/i,/\bservice kit\b|\bfilters?\b/i],[/clutch plate$/i,/\bbolts?\b/i],[/clutch release bearing$/i,/\b(arm|fork|pivot)\b/i],[/window regulator$/i,/\bjaws?\b/i],[/tyre pressure sensor$/i,/\b(repair|service|valve) kit\b/i],
  [/^bonnet$/i,/\bslam\b|\bactuators?\b/i],[/wiper arm$/i,/\bhousing\b/i],[/wheel arch liner$/i,/\bflaps?\b|\baccess\b|\bhex\b|\bnuts?\b/i],[/wiper linkage$|^headlight$|heater blower motor$|steering rack$/i,/\bleft hand drive\b|\blhd\b/i],[/towbar$/i,/\b(gears?|repair|swivel)\b|\bwiring (kit|loom)\b/i],[/^headlight$/i,/\b(diodes?|angel eyes?|wiring|glass|diffusers?)\b/i],[/door handle$/i,/\b(bezel|inner|interior|inside|internal)\b/i],[/engine oil/i,/\bservice kit\b|\bfilters?\b/i]];
function noExtras(t){return String(t||'').replace(/(\b(with|w\/|inc(l|luding|ludes)?|plus|and)\b\.?|&|\+)\s*([\w-]+\s+){0,2}?(bolts?|screws?|nuts?|gaskets?|seals?|clips?|circlips?|fitting kit|reservoir|control (module|unit)|filters?)\b/gi,' ');}
function isBit(title,part){if(isCaliperSearch(part)&&isCaliperMotor(title))return true;
  if(BITS2.some(function(b){return b[0].test(part)&&!b[1].test(part)&&b[1].test(noExtras(title));}))return true;
  return isBitOld(title,part);}
function isBitOld(title,part){return BITS.some(function(b){return b[0].test(part)&&!b[1].test(part)&&b[1].test(title);});}
function coreNouns(partName){
  return partName.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/)
    .filter(function(w){return (w.length>2||w==='cv'||/^h\d$/.test(w)) && POSITION_WORDS.indexOf(w)===-1;});
}
// Engine oil: the grade must match exactly, and bike, garden and gearbox oils are never right
function oilGrades(t){var out=[],re=/(?:^|[^\d])(\d{1,2})\s?w\s?[-\/]?\s?(\d{2})(?!\d)/gi,m;while((m=re.exec(String(t||''))))out.push(m[1]+'w'+m[2]);return out;}
function isOilPart(p){return /\boil\b/i.test(p)&&oilGrades(p).length>0;}
// Parts that wear out are only worth buying new
function isWearPart(p){return /\bbrake (pad|dis[ck]|shoe)s?\b|\b(oil|air|cabin|pollen|fuel) filters?\b|\b(spark|glow) ?plugs?\b|\bwiper blades?\b|\b(timing|cam|drive|fan|aux|auxiliary|alternator) belts?\b|\bclutch (kit|plate|disc)s?\b/i.test(p)&&!/housing|box|sensor|lead|cable|socket|tool|cover|cap\b|carrier|bracket/i.test(p);}
function isFluidPart(p){return (isOilPart(p)||/engine oil|gearbox oil|adblue|screen ?wash|fluid|coolant|antifreeze/i.test(p))&&!/sensor|pump|hose|pipe|tank|reservoir|bottle|cap\b|filter|cooler|flange|switch|valve/i.test(p);}
// Whole bumpers, not the crash bar behind it, the lip under it, or brackets, guards and trims.
// "Bumper kit with grilles" is still a bumper, so anything after with, + or & doesn't count against it.
var BUMPER_BIT=/\bwiring\b|\bloom\b|\bharness\b|reinforc|crash ?(bar|beam)|impact ?(bar|beam)|\bbeam\b|cross ?member|\bcarrier\b|slam panel|\blips?\b|splitter|spoiler|valance|diffuser|deflector|under ?tray|\bskirt\b|\bguards?\b|protector|protection|\bmount(s|ings?)?\b|brackets?|\bclips?\b|\bbolts?\b|\btrims?\b|surrounds?|\bstrips?\b|mould(ing)?s?\b|\bcorner\b|\binserts?\b|\btow(ing)?\b|sticker|badge|\bsensors?\b|absorber|\bfoam\b|\bgrill(e|es|s)?\b|\bvents?\b|\bsupports?\b|repair|\bducts?\b|\breflectors?\b|\bhooks?\b|\bbelly pan\b|\b(upper|lower) panel\b|\bbumper parts\b|\bhole cover\b|\bretainers?\b|\bholders?\b|\bfixings?\b|\bfasteners?\b|\bair guide\b|\b(lower|centre|center|middle) section\b|\blevers?\b|\bpivot\b|\bmold(ing)?s?\b|\b2056202034\b|\bbumper side\b/i;
function isBumperSearch(p){return /\bbumpers?\b/i.test(p)&&!BUMPER_BIT.test(p)&&!/cover/i.test(p);}
function isBumperBit(title){
  var t=String(title||'');
  if(!/\bbumpers?\b/i.test(t)||/door bumper|bumper car|motor ?cycle|\bfoot ?peg/i.test(t))return true;
  if(/\bbumper (lower |upper |centre |center |primed )*grill/i.test(t)&&!/\b(with|inc\w*|and)\b|[+&]/i.test(t))return true;
  var own=t.split(/\bwith(?:out)?\b|\bw\/|\+|\binc(?:l|luding)?\b|\bno\b/i)[0];
  if(/\bprimed\b|\bcomplete\b|\bbumper kit\b|ready (2|to) paint/i.test(t))own=own.replace(/\bgrill(e|es|s)?\b|\btrims?\b|\bsurrounds?\b/gi,' ');
  return !/\bbumpers?\b/i.test(own)||BUMPER_BIT.test(own);
}
// Clutch plates are nearly always sold in a kit with the cover, so both searches show kits
function isClutchSetSearch(p){return /\bclutch (kit|plate|disc)s?\b/i.test(p)&&!/friction|cover|pressure|slave|master|flywheel|bolt|tool/i.test(p);}
// Friction plate packs for the inside of an automatic (DSG) or motorbike gearbox, not a clutch for a manual car
var CLUTCH_NOTE='<strong>Clutch plates are usually sold as a kit</strong> with the cover, so we show kits too.';
function isGearboxPlates(t){return /\bfriction\b|\bclutch plates\b|\bclutch plate (set|pack|kit)\b|\bsteels\b/i.test(t||'')&&!/cover/i.test(t||'');}
function isClutchBit(t){return /\bclutch (slave|master|hydraulic|pedal|cable|hose|pipe|release|fork|lever|line|bleed)/i.test(t||'')&&!/\bclutch kit\b|\bplate\b/i.test(t||'');}
function clutchKitTitle(t){return String(t||'').replace(/\b(with|inc(l|luding)?|free|and)?\.? ?(alignment|aligning|centering|centring) tool\b/gi,' ').replace(/\b(cover|pressure plate|bearing|csc|bolts?)\b/gi,' ').replace(/\bplate\b/gi,' ');}
// Whole door mirrors, not covers, trims, glass or brackets. The eBay worker has the same rule.
var MIRROR_BIT=/\b(lamps?|lights?|covers?|caps?|trims?|frames?|brackets?|casings?|lens|surround|housings?|glass|turn signal|indicators?|cameras?|switch|motor|actuator|connector)\b/i;
function isMirrorSearch(p){return /\b(door|wing|side) mirrors?\b/i.test(p)&&!MIRROR_BIT.test(p);}
function isMirrorBit(title){
  var t=String(title||'');
  if(!/mirror/i.test(t)||/rear ?view|interior|blind ?spot|towing|baby|dash ?cam/i.test(t))return true;
  if(/\bmirrors?( base)? (rubber|gaskets?|seals?|shell|protectors?|guards?)\b|\bmirror covers? (for|fits?)\b|\bgaskets?\b|\banti-?theft\b/i.test(t))return true;
  if(/\bcover caps?\b|\bmirror (cover )?caps?\b|\bcaps covers?\b/i.test(t))return true;
  if(/\b(fold(ing)?|mirror|adjust\w*) (motor|actuator)|control (unit|module)|\bwiring\b|\bloom\b|\bharness\b/i.test(t))return true;
  if(/\bmirror (cable|glasses)\b/i.test(t))return true;
  if(/\bglass(es)?\b/i.test(t)&&!/\b(with|inc|incl|including)\b.{0,12}glass|complete/i.test(t))return true;
  if(/electric|heated|power ?fold|folding|\bmanual\b|complete|\bfull\b|\bwhole\b/i.test(t))return false;
  return MIRROR_BIT.test(t);
}
// Mirrors and shock absorbers are sold by side. UK cars: left is the passenger side, right is the driver's side.
function isShockSearch(p){return /\bshocks?\b|\bstruts?\b/i.test(p)&&!/mount|bearing|boot|bonnet|tailgate|cover|bump|spring|bush|brace|bolt|top/i.test(p);}
function isCaliperSearch(p){return /\bcalipers?\b/i.test(p)&&!/repair|rebuild|\bkits?\b|carrier|bracket|paint|cover|slid|\bpins?\b|piston|seal|bolt|fitting|hose/i.test(p);}
// Other parts made for one side of the car. The side buttons only show for these when the listings say left or right
function isHandedPart(p){return /\b((outer )?(track|tie) rod end|headlights?|headlamps?|(rear|tail) lights?|fog lights?|side indicator|mirror (glass|cover)|front wing|door handle|window regulator|door lock( actuator)?|drive ?shaft|front wiper arm|wheel arch liner|handbrake cable|brake hose|abs sensor|parking sensor)$/i.test(String(p||'').trim());}
function isSideSearch(p){return isMirrorSearch(p)||isShockSearch(p)||isCaliperSearch(p)||isArmSearch(p)||isHandedPart(p);}
function mirrorSide(title){
  var t=String(title||'').replace(/\b(left|right)[ -]hand[ -]drive\b|\b[lr]hd\b/gi,' ');
  var l=/\bleft\b|\blhs?\b|\bn\/s\b|\bnsf?\b|\bpassenger'?s?\b|\bnear ?-?side\b|\b(front|rear) l\b/i.test(t),r=/\bright\b|\brhs?\b|\bo\/s\b|\bosf?\b|\bdriver'?s?\b|\boff ?-?side\b|\b(front|rear) r\b/i.test(t);
  if((l&&r)||/\bpairs?\b|\b(2|two) ?(x|pcs?)\b|\bx ?2\b|\bshock absorbers\b.{0,12}\bset\b|\bl ?[&+\/] ?r\b|\bboth sides\b/i.test(t))return 'Both';
  return l?'Left':r?'Right':'';
}
function onSide(title,side){var m=mirrorSide(title);return !side||m===side||m==='Both';}
function sideBar(titles,side,part){
  if(!isSideSearch(part)||!titles.length)return '';
  if(isHandedPart(part)&&!side){var one=titles.filter(function(t){return /^(Left|Right)$/.test(mirrorSide(t));}).length;if(one<2||one*4<titles.length)return '';}
  function b(k,name,sub){var n=titles.filter(function(t){return onSide(t,k);}).length;return '<button type="button" class="sideb'+(k===side?' on':'')+'" aria-pressed="'+(k===side)+'" onclick="setSide(\''+k+'\')">'+name+' ('+n+')'+(sub?'<small>'+sub+'</small>':'')+'</button>';}
  var un=side?titles.filter(function(t){return !mirrorSide(t);}).length:0;
  return '<div class="sidebar"><p>Which side do you need?</p><div role="group" aria-label="Side of the car">'+b('Left','Left','Passenger side')+b('Right','Right','Driver\'s side')+b('','All','Either side')+'</div>'+(un?'<p class="sden">'+un+' more '+(un===1?'doesn\'t':'don\'t')+' say which side. Tap All to see '+(un===1?'it':'them')+'.</p>':'')+'</div>';
}
// The Corsa from 2020 is built on Peugeot 208 parts. Sellers still list these older Corsa parts for it, so hide them for that car
var OLD_CORSA=/\b(16491|16942|P59045|ADW194209|LP1861|PCP1879|0986424707|P59084|821301|622323609|622323633|QKT4021AF|GDB1668|GDB1769)\b/i;
function corsaMix(title){var v=typeof vehicle!=='undefined'&&vehicle;if(typeof theCar==='function'){try{v=theCar()||v;}catch(e){}}
  // The old 6.2 C63 radiator is often ticked for the 2015 on C-Class too
  if(v&&parseInt(v.year,10)>=2016&&/^mercedes/i.test(v.make||'')&&/^c\b/i.test(v.model||'')&&/\bA?(1975000003|2125001400)\b/i.test(String(title||'')))return true;
  return !!v&&parseInt(v.year,10)>=2020&&/vauxhall/i.test(v.make||'')&&/^corsa\b/i.test(v.model||'')&&(OLD_CORSA.test(String(title||''))
    // naming its old General Motors cousins, and no Peugeot, Citroen or Corsa F, means the older Corsa
    ||(/\b(adam|astra|meriva|zafira|insignia|corsavan|vectra|agila|chevrolet|cruze|saab|punto|alfa|fiat)\b/i.test(title||'')&&!/\b(peugeot|citro\S*|ds\d?|psa|208|2008|grandland|crossland|corsa[ -]?f|mk ?(5|v|f)|(2019|2020) ?(-|on|to|>|\+))/i.test(title||'')&&!/\b(bulbs?|wiper blades?|universal|battery|mud ?flaps?|tpms|tyre|wheel trims?|engine oil)\b/i.test(title||'')));}
// Words that describe the part, not a different part: "manual" is the gearbox, "4 pin" is the plug, and a turbo sold with gaskets is still a turbo
function plainTitle(title,part){
  var t=String(title||'');
  if(!/\b(owner'?s?|workshop|service|repair|haynes|instructions?|user|hand ?book|autodata)\b[\w\s,&-]*\bmanual\b|\bmanual (book|pdf|download)\b/i.test(t))t=t.replace(/\bmanual\b/gi,' ');
  t=t.replace(/\b\d{1,2}[ -]?pins?\b/gi,' ');
  if(/^turbocharger$/i.test(part))t=t.replace(/(\+|&|\bwith\b|\bw\/|\band\b|\binc(l|luding)?\b)\s*(\w+\s+){0,2}?\(?\s*(motor|gaskets?)(\s*(&|and|\+)\s*gaskets?)?(\s+(kit|set))?/gi,' ');
  if(/^headlight$/i.test(part))t=t.replace(/\bbulb[ -]head/gi,'Head').replace(/\b(black|chrome) surround\b(?! trim)/gi,' ');
  return t;
}
// Parts for the Sprinter before 2006 (901 to 905), and turbos and the like for the Movano, Master and NV400 vans, are sometimes ticked for the wrong vehicle
function otherVan(title){
  var v=typeof vehicle!=='undefined'&&vehicle;if(typeof theCar==='function'){try{v=theCar()||v;}catch(e){}}
  if(!v||!v.make)return false;
  var t=String(title||''),mk=String(v.make).toLowerCase();
  if(/^mercedes/.test(mk)&&/sprinter/i.test(v.model||'')&&parseInt(v.year,10)>=2007&&/\b[wb]?90[1-5]\b/i.test(t)&&!/\b[wb]?(90[679]|910)\b/i.test(t))return true;
  return /\b(movano|nv400|interstar)\b/i.test(t)&&!/renault|nissan|vauxhall|opel/.test(mk)&&!vehicleNamed(t,mk);
}
function vehicleNamed(t,mk){return (MAKE_ALIASES[mk]||[mk]).some(function(m){return normT(t).indexOf(normT(m))!==-1;});}
// "Front Left Caliper with Carrier" is a whole caliper. Sellers leave out "brake", and extras after with, + or & don't make it a bit
function caliperTitle(title){
  var t=String(title||'');
  t=t.replace(/(\bcalipers?\b.*?)(\b(with|w\/|inc(l|luding|ludes)?|plus|and)(?![a-z])\.?|&|\+)\s*((new|fitting|mounting|the|its)\s+)*(carriers?|brackets?|bolts?|clips?|pins?|pistons?)\b/gi,'$1 ');
  if(!/\bbrak(e|es|ing)\b/i.test(t)&&/\b(front|rear|left|right|nearside|offside|n\/s|o\/s)\b/i.test(t)&&!/\b(vernier|digital|hangers?|gauge)\b/i.test(t))t=t.replace(/\bcaliper/i,'Brake Caliper');
  return t;
}
function isRelevantResult(title, partName){
  if(isTyreSearch(partName))return isRealTyre(title,partName);
  if(isMirrorSearch(partName))return !isMirrorBit(title);
  if(isBumperSearch(partName))return !isBumperBit(title);
  if(isClutchSetSearch(partName)){
    if(isGearboxPlates(title)||isClutchBit(title))return false;
    // sellers list what is in the box, "Clutch Kit (Cover+Plate+CSC)". Those words are not a wrong part here
    if(/\bkits?\b/i.test(title||'')){partName='Clutch Kit';title=clutchKitTitle(title);}
  }
  if(isOilPart(partName))return oilGrades(title).indexOf(oilGrades(partName)[0])!==-1&&!/motor ?cycle|motor ?bike|\bmoto\b|\b[24]t\b|\b(2|4|two|four)[ -]?stroke|scooter|marine|outboard|mower|garden|tractor|gear ?(box)? ?oil|transmission|fork oil|\bused\b|empty|sticker|service kit|\bfilters?\b/i.test(title||'');
  var plain=isListedPart(partName)||isArmSearch(partName);
  // "Header Tank & Cap" is a whole tank that comes with a cap. "Tank Cap" is only the cap
  if(/expansion (tank|bottle)$/i.test(partName))title=String(title||'').replace(/ ?(&|\+|\b(and|with|inc(l|luding)?|w)\b\.?\/?) ?(a |new |level )?(caps?|lid|sensor)\b/gi,' ');
  // sellers call a mirror cover a "cover cap", "casing" or "housing"
  if(/mirror cover$/i.test(partName)&&/\bcovers?\b/i.test(title||''))title=String(title).replace(/\b(caps?|cases?|casings?|housings?)\b/gi,' ');
  if(/^clutch release bearing$/i.test(partName)&&/\bclutch (kit|set)\b|\b[23] ?(pc|piece)\b/i.test(title||''))return false;
  if(/^egr valve$/i.test(partName)&&/\bcool(er|ing)\b|\b(vacuum|solenoid)\b|\bgaskets?\b(?! (set|kit))/i.test(String(title||'').replace(/\b(with|without|w\/o?|inc(l|luding)?|no|plus|and)\b.*$|[&+].*$/i,'')))return false;
  if(/^heater blower motor$/i.test(partName)&&/\blhd\b|resist/i.test(title||''))return false;
  if(/\bbush(es)?$/i.test(partName)){
    // "Control Arm Bush ... Mounting" is still a bush; a rear trailing arm bush is a different part
    if(/\bbush(es)?\b/i.test(title||''))title=String(title).replace(/\bmount(ing)?s?\b/gi,' ');
    if(/wishbone|control arm/i.test(partName)&&/\btrailing\b/i.test(title||'')&&!/\b(control|wishbone)\b/i.test(title||''))return false;
  }
  // bulbs are sold by number (382, H4), and "3 pin" describes the bulb
  if(/ bulb( h\d+)?$/i.test(partName)){
    var bt=String(title||'');
    if(!/\bbulbs?\b/i.test(bt)||/\b(holders?|connectors?|removal|tool|cover|caravan|motor ?(bike|cycle)|torch|household)\b/i.test(bt))return false;
    if(/^brake light/i.test(partName))return /\b(brake|stop|380|382|p21\/5w|p21w)\b/i.test(bt);
    if(/^indicator/i.test(partName))return /\b(indicators?|581|wy5w|py21w|turn signal)\b/i.test(bt);
    if(/^headlight/i.test(partName)){var ht=(partName.match(/h\d+/i)||[''])[0].toLowerCase();return !ht||new RegExp('\\b'+ht+'\\b','i').test(bt);}
  }
  if(/^coolant antifreeze$/i.test(partName))return /\bcoolant\b|\banti[ -]?freeze\b/i.test(title||'')&&!/\b(testers?|tank|caps?|hoses?|pump|sensor|flush|bottle cap|screen ?wash|de-?icer|motor ?cycle|central heating|caravan)\b/i.test(title||'');
  if(/^sump plug$/i.test(partName))title=String(title||'').replace(/\b(with|and|w)\b[\w -]*\b(washers?|seals?|o ?-?rings?|gaskets?)\b/gi,' ');
  if(/^gear linkage$/i.test(partName))title=String(title||'').replace(/\bbush(es|ing)?\b/gi,' ');
  if(isCaliperSearch(partName))title=caliperTitle(title);
  title=plainTitle(title,partName);
  if(plain&&isBit(title||'',partName))return false;
  if(corsaMix(title,partName)||otherVan(title))return false;
  var t = ' ' + (plain?sameWords(title):title||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ') + ' ';
  // splash guards, backing plates and disc screws are not brake discs
  var NOT_DISC=/\bsp?l?ash\b|\bpanels?\b|shield|\bguards?\b|back(ing)? ?plate|dust (cover|plate|cap)|\b(screws?|bolts?)\b|\bdisc lock/i;
  if(/\bbrake discs\b/i.test(partName)&&/caliper carrier/i.test(title||''))return false;
  if(/\bbrake discs?\b/i.test(partName)&&NOT_DISC.test(title||'')&&!NOT_DISC.test(partName))return false;
  // mounts, cushions, covers and bump stops are not shock absorbers, unless they come with one ("shock absorbers with top mounts")
  var NOT_SHOCK=/\bcushions?\b|\b(strut |top |upper )?mount(s|ings?)?\b|\bcovers?\b|membrane|\bbellows?\b|\bboots?\b|gaiters?|bump ?stops?|\bbuffers?\b|\bbearings?\b|\bbush(es|ings?)?\b|\b(bolts?|nuts?)\b|protection kit|dust kit/i;
  if(/\b(shock|strut)/i.test(partName)&&!/bonnet|tailgate/i.test(partName)&&!NOT_SHOCK.test(partName)){
    // "Shock absorber assembly kit" is the parts trade name for dust covers and bump stops. "Strut Su" is "Strut Support" cut short
    if(/\bshock absorbers? (assembly|fitting|mounting|repair|service|dust|protection) kit\b/i.test(title||'')&&!/\bsprings?\b|\bstruts?\b|\bcomplete\b|\bpair\b/i.test(title||''))return false;
    if(/\bstrut su(p\w*)?(?![\w])/i.test(title||''))return false;
    var ns=String(title||''),nm=ns.match(NOT_SHOCK),sm=ns.match(/\b(shock(er)?s?( absorbers?)?|struts?|dampers?)\b/i);
    if(nm&&sm){
      var gap=nm.index>sm.index?ns.slice(sm.index+sm[0].length,nm.index):ns.slice(nm.index+nm[0].length,sm.index);
      if(!/\+|&|\b(and|with|without|plus|inc|incl|including|excl|no)\b/i.test(gap))return false;
    }
  }
  var core = coreNouns(plain?sameWords(partName):partName);
  if(core.length===0) return true;
  for(var i=0;i<core.length;i++){
    var w = core[i];
    var wSing = w.replace(/s$/,'');
    if(/^h\d+$/.test(w)&&t.indexOf(' '+w+' ')===-1)return false; // H1 is not H11
    if(t.indexOf(' '+w+' ')===-1 && t.indexOf(' '+w)===-1
       && t.indexOf(' '+wSing+' ')===-1 && t.indexOf(' '+wSing)===-1){
      return false;
    }
  }
  for(var j=0;j<WRONG_NOUNS.length;j++){
    var bad = WRONG_NOUNS[j];
    if(partName.toLowerCase().indexOf(bad.trim())!==-1) continue;
    if(bad==='cover'&&/wheel trims|undertray|arch liner/i.test(partName)) continue;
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
var VEHICLE_MAKES = ['bmw','vw','volkswagen','ford','vauxhall','audi','mercedes','benz','renault','peugeot','citroen','fiat','toyota','honda','nissan','mazda','hyundai','kia','skoda','seat','mini','opel','volvo','jaguar','porsche','ferrari','lamborghini','maserati','bentley','tesla','jeep','chevrolet','mitsubishi','subaru','suzuki','lexus','infiniti','alfa','saab','dacia','smart','mclaren','lotus','aston','rover','daihatsu','isuzu','iveco','ldv','maxus','daewoo','chrysler','dodge','ssangyong','proton','perodua','triumph','bsa','ajs','matchless','norton','yamaha','kawasaki','ducati','harley','vespa','piaggio','lambretta','byd'];
var MAKE_ALIASES = {
  'volkswagen':['vw','volkswagen'],
  'vw':['vw','volkswagen'],
  'mercedes-benz':['mercedes','benz'],
  'mercedes':['mercedes','benz'],
  'land rover':['rover','land rover'],
  'range rover':['rover','range rover','land rover'],
  'chevrolet':['chevrolet','daewoo'],
  'daewoo':['daewoo','chevrolet'],
  'jeep':['jeep','chrysler'],
  'ldv':['ldv','maxus'],
  'maxus':['maxus','ldv'],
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
// A Discovery is not a Discovery Sport, and there are four different Range Rovers. Returns the ones a title or logbook model names.
function roverModels(text){
  var t=normT(String(text||'').replace(/rangerover/gi,'range rover')),out={};
  function take(re,name){if(re.test(t)){out[name]=1;t=t.replace(re,' ');}}
  take(/ (discovery|disco) sport(?= )/g,'Discovery Sport');take(/ range rover sport(?= )/g,'Range Rover Sport');
  take(/ (range rover )?evoque(?= )/g,'Range Rover Evoque');take(/ (range rover )?velar(?= )/g,'Range Rover Velar');
  take(/ discovery(?= )/g,'Discovery');take(/ range rover(?= )/g,'Range Rover');take(/ defender(?= )/g,'Defender');take(/ freelander(?= )/g,'Freelander');
  if(/ sport /.test(t+' ')){if(out.Discovery)out['Discovery Sport']=1;if(out['Range Rover'])out['Range Rover Sport']=1;} // "Discovery 5 & Sport"
  return Object.keys(out);
}
function isLandRover(v){return /^(land|range) ?rover$/.test(normT(v&&v.make).trim());}
function roverOf(v){return isLandRover(v)?roverModels(String(v.model||'')).sort(function(a,b){return b.length-a.length;})[0]||'':'';}
function wrongRover(title,v){var mine=roverOf(v),named=mine?roverModels(title):[];return named.length>0&&named.indexOf(mine)===-1;}
// The model for labels: "Discovery Sport" and "3 Series", not just "Discovery" and "3"
// The reg lookup can say just "C" for a C-Class or "3" for a 3 Series. Sellers and eBay use the full name
function fullModel(make,model){
  var m=String(model||'').trim();
  if(/^mercedes/i.test(make||''))return m.replace(/^([abcegmrsvx])(?:[ -]?class)?(?= (?!\d)|$)/i,function(a,l){return l.toUpperCase()+' Class';});
  if(/^toyota$/i.test(make||''))return m.replace(/^rav[ -]4\b/i,'RAV4');
  if(/^bmw$/i.test(make||''))return m.replace(/^([1-8])(?: series)?(?= (?!\d)|$)/i,'$1 Series');
  return m;
}
function shortModel(v){
  var w=String((v&&v.model)||'').split(' ');
  return roverOf(v)||(w[1]&&(/^(range|grand|santa|land|model|new)$/i.test(w[0])||/^(series|class)$/i.test(w[1]))?w[0]+' '+w[1]:w[0]);
}
function modelNames(v){
  var make=normT(v&&v.make).trim();
  var words=String((v&&v.model)||'').toLowerCase().split(/\s+/).filter(Boolean);
  if(!words.length)return [];
  var a=normT(words[0]).trim(), b=normT(words[1]).trim(), out=[], m;
  if((m=a.match(/^m?([1-8])\d\d[a-z]*$/))&&make==='bmw')out.push(m[1]+' series',a);
  else if(b==='series'||b==='class')out.push(a+' '+b);
  else if(make.indexOf('mercedes')===0&&(m=(a+b).match(/^([a-z]{1,3})\d{2,3}/)))out.push(m[1]+' class',(a+' '+b).match(/^[a-z]+ ?\d+/)[0]),m[1].length===3&&out.push(m[1]);
  else if(['range','grand','santa','land','model','new','rav','cooper'].indexOf(a)!==-1&&b)out.push(a+' '+b);
  else if(a.length===1||/^\d$/.test(a)){var mk=MAKE_ALIASES[make]||[make];mk.forEach(function(k){out.push(k+' '+a,k+a);});}
  else out.push(a);
  return out;
}
function titleYears(title){
  var out=[],m,now=new Date().getFullYear()+1,t=String(title||'').replace(/\b((?:19|20)\d\d)\/\d\d ?(-|–|to) ?((?:19|20)\d\d)\b/g,'$1-$3') // "2012/13-2020"
    .replace(/\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? ((?:19|20)\d\d)\b/gi,'$1'); // "January 2009 to December 2013"
  function full(y){y=parseInt(y,10);return y<100?(y>50?1900+y:2000+y):y;}
  // parts makers write month.year: "06.01-12.19" or "10.17-"
  var my=/(?:^|[^\d.\/])(?:0[1-9]|1[0-2])[.\/](\d\d) ?(?:-|–|>) ?(?:(?:0[1-9]|1[0-2])[.\/](\d\d)(?![\d.\/])|(?=\s|$|[a-z)]))/gi;
  while((m=my.exec(t)))out.push([full(m[1]),m[2]?full(m[2]):now,!m[2]]);
  if(out.length)return out.filter(function(r){return r[1]>=r[0]&&r[0]<=now;});
  var re=/\b((?:19|20)\d\d)\s*(?:-|–|to\b|>|\/|\+|on(?:wards)?\b)\s*((?:19|20)\d\d|\d\d(?!\d)|on(?:wards)?|present)?/gi;
  while((m=re.exec(t)))out.push([full(m[1]),m[2]&&/\d/.test(m[2])?full(m[2]):now,!(m[2]&&/\d/.test(m[2]))]);
  if(!out.length&&(m=t.match(/\b(?:up ?to|until|till|pre)[ -]?((?:19|20)\d\d)\b/i)))out.push([1950,full(m[1]),false]);
  if(!out.length){re=/(?:^|\s)([0129]\d)\s?(?:-|to)\s?([0129]\d|on(?:wards)?)?(?=\s|$|\.)/gi;
    while((m=re.exec(t)))out.push([full(m[1]),/\d/.test(m[2]||'')?full(m[2]):now,!/\d/.test(m[2]||'')]);}
  return out.filter(function(r){return r[1]>=r[0]&&r[0]<=now;});
}
function partEnd(x){var t=normT(x),f=/ front /.test(t),r=/ rear /.test(t);return f&&!r?'Front':r&&!f?'Rear':'';}
function isSafetyPart(p){return !/fluid|cleaner|light|lamp|bulb|bonnet|boot|tailgate/i.test(p)&&/\bbrake|caliper|\babs\b|steering|tie rod|track rod|wishbone|control arm|ball joint|shock|strut|coil spring|suspension|wheel bearing|anti roll/i.test(p);}
function isClutchPart(p){return /\bclutch/i.test(p)&&!/air ?con|a\/c|compressor|fan|viscous/i.test(p);}
function isUniversalPart(p){return /\boil \d|engine oil|gearbox oil|adblue|screen ?wash|fluid|coolant|antifreeze|bulb|tyre|tire/i.test(p)&&!/sensor|pump|hose|pipe|tank|reservoir|bottle|cap\b|switch|valve|holder/i.test(p);}
// Same car, wrong engine: eBay confirms make, model and year, but not petrol or diesel or engine size.
function isEnginePart(p){return /filter|clutch|flywheel|timing|water pump|thermostat|plug|alternator|starter|radiator|catalytic|dpf|exhaust|silencer|flexi|turbo|injector|gasket|belt|compressor|crankshaft|camshaft|lambda|\begr\b|\bnox\b|fuel pump|intercooler|map sensor|\bsump\b|throttle|air flow|engine mount|coil$|driveshaft|\bservice\b/i.test(p)&&!/cabin|pollen/i.test(p);}
function engineCheck(title,v){
  var t=normT(title),raw=(v&&v.raw)||{},fuel=String(raw.fuelType||'').toLowerCase(),cc=parseInt(raw.engineCapacity,10);
  var diesel=/ (diesel|tdci|tdi|hdi|bluehdi|cdti|dci|crdi|jtd|jtdm|multijet|cdi|ddis|d 4d|duratorq) /.test(t.replace(/(\d)(tdci|cdti|tdi|hdi|dci|crdi)/g,'$1 $2')),petrol=/ (petrol|ecoboost|tsi|tfsi|fsi|vti|vvt|zetec|duratec|mpi|gdi|t gdi) /.test(t.replace(/ focus zetec| fiesta zetec/g,' '));
  var isD=/diesel/.test(fuel),isP=/petrol/.test(fuel)&&!isD;
  if(isP&&diesel&&!petrol)return 'wrong';
  if(isD&&petrol&&!diesel)return 'wrong';
  var sizes=String(title).match(/\b[0-7]\.\d(?=\b|[a-z])/gi);
  if(cc>1200&&cc<1300&&/\b1\.25(?=\b|[a-z])/i.test(title))return 'ok'; // Ford writes its 1242cc engine as 1.25
  if(cc>600&&sizes&&sizes.length&&!sizes.some(function(x){return Math.abs(parseFloat(x)-cc/1000)<0.076;}))return 'wrong';
  return sizes&&cc>600?'ok':'unknown';
}
// Shapes by year. If a title names a shape of this model and none of them were on sale in the car's year, it's wrong.
// [mark number or 0, letter, chassis codes, first year, last year]. Years overlap on purpose at changeovers.
var SHAPES={
 'honda civic':[[7,'','eu ep ep1 ep2 ep3',2000,2006],[8,'','fn fn1 fn2 fn3 fn4 fd',2005,2012],[9,'','fb',2011,2017],[10,'','fc fc1 fk6 fk7 fk8',2016,2022],[11,'','fl fe',2021,2099]],
 'kia sportage':[[1,'','',1993,2004],[2,'','je km',2004,2010],[3,'','sl',2010,2016],[4,'','ql',2015,2022],[5,'','nq5',2021,2099]],
 'hyundai i10':[[1,'','pa',2007,2014],[2,'','ba ia',2013,2020]],
 'peugeot 208':[[1,'','',2012,2020],[2,'','',2019,2099]],'ford fiesta':[[1,'','',1976,1983],[2,'','',1983,1989],[3,'','',1989,1997],[4,'','',1995,2003],[5,'','',2001,2009],[6,'','',2002,2018],[7,'','',2008,2018],[8,'','',2017,2030]], // sellers call the 2008-2017 car both Mk6 and Mk7

 'suzuki swift':[[3,"","rs413 rs415 rs416 ez mz fz nz",2005,2017],[4,"","fz nz",2010,2017],[4,"","",2017,2024],[5,"","az",2017,2024],[6,"","zc zd",2024,2099]],
 'renault clio':[[1,'','',1990,1998],[2,'','',1998,2006],[3,'','',2005,2013],[4,'','',2012,2020],[5,'','',2019,2099]],
 'volkswagen golf':[[3,'','',1991,1999],[4,'','',1997,2006],[5,'','',2003,2009],[6,'','',2008,2013],[7,'','',2012,2021],[8,'','',2019,2099]],
 'volkswagen polo':[[3,'','6n 6n2',1994,2002],[4,'','9n 9n3',2001,2010],[5,'','6r 6c',2009,2018],[6,'','aw aw1',2017,2099]],
 'ford focus':[[1,'','',1998,2005],[2,'','',2004,2012],[3,'','',2010,2019],[4,'','',2018,2099]],
 'skoda octavia':[[1,'','1u',1996,2011],[2,'','1z',2004,2014],[3,'','5e',2012,2021],[4,'','nx',2019,2099]],
 'vauxhall astra':[[4,'g','',1998,2006],[5,'h','',2004,2014],[6,'j','',2009,2018],[7,'k','',2015,2022],[8,'l','',2021,2099]],
 'vauxhall corsa':[[1,'b','',1993,2001],[2,'c','',2000,2007],[3,'d','',2006,2015],[4,'e','',2014,2020],[5,'f','',2019,2099]],
 'bmw x5':[[0,'','e53',1999,2007],[0,'','e70',2006,2014],[0,'','f15 f85',2013,2019],[0,'','g05 f95',2018,2099]],
 'bmw 3 series':[[0,'','e46',1998,2007],[0,'','e90 e91 e92 e93',2004,2014],[0,'','f30 f31 f34 f80',2011,2020],[0,'','g20 g21 g28 g80',2018,2099]],
 'bmw 1 series':[[0,'','e81 e82 e87 e88',2004,2014],[0,'','f20 f21',2011,2020],[0,'','f40',2019,2099]],
 'audi a3':[[0,'','8l',1996,2004],[0,'','8p',2003,2013],[0,'','8v',2012,2021],[0,'','8y',2019,2099]],
 'audi a4':[[0,'','b5',1994,2001],[0,'','b6',2000,2006],[0,'','b7',2004,2009],[0,'','b8',2007,2016],[0,'','b9',2015,2025]],
 'mercedes benz c class':[[0,'','w203 s203',2000,2008],[0,'','w204 s204 c204',2007,2016],[0,'','w205 s205 c205 a205',2014,2023],[0,'','w206 s206',2021,2099]],
 'nissan qashqai':[[0,'','j10',2006,2014],[0,'','j11',2013,2022],[0,'','j12',2021,2099]],
 'nissan juke':[[0,'','f15',2010,2020],[0,'','f16',2019,2099]],
 'toyota prius':[[0,'','w2 xw20 nhw20',2003,2010],[0,'','w3 xw30 zvw30',2009,2016],[0,'','w5 xw50 zvw50',2015,2023]]
};
// Four Minis were on sale at once, and sellers name them by code. Codes for a different body or an older car are wrong
function wrongMini(title,v){
  if(!/^(bmw )?mini$/.test(normT(v&&v.make).trim()))return false;
  var y=parseInt(v.year,10),c=(String(title||'').toUpperCase().match(/\b[RF](5[0-9]|6[0-9])\b/g)||[]).filter(function(x){return /^(R5[0235-9]|R6[01]|F5[4-7]|F60)$/.test(x);}),m=normT(v.model);
  if(!y||!c.length)return false;
  var Y={R50:[2001,2006],R53:[2001,2006],R52:[2004,2009],R55:[2007,2015],R56:[2006,2014],R57:[2008,2016],R58:[2011,2015],R59:[2011,2015],R60:[2010,2017],R61:[2012,2017],F54:[2015,2099],F55:[2013,2099],F56:[2013,2099],F57:[2015,2099],F60:[2016,2099]};
  var body=/countryman/.test(m)?/R60|F60/:/paceman/.test(m)?/R61/:/clubman/.test(m)?/R55|F54/:/convertible|cabrio/.test(m)?/R52|R57|F57/:/coupe/.test(m)?/R58/:/roadster/.test(m)?/R59/:/hatch/.test(m)?/R50|R53|R56|F55|F56/:/R5[02367]|F5[567]/;
  return !c.some(function(x){return body.test(x)&&y>=Y[x][0]&&y<=Y[x][1];});
}
var ROMAN={i:1,ii:2,iii:3,iv:4,v:5,vi:6,vii:7,viii:8,ix:9};
function wrongShape(title,v){
  if(wrongMini(title,v))return true;
  var mk=normT(v&&v.make).trim(),year=parseInt(v&&v.year,10),nm=modelNames(v)[0];
  if(mk==='vw')mk='volkswagen';if(mk==='mercedes')mk='mercedes benz';
  var list=nm&&SHAPES[mk+' '+nm];
  if(!list||!year)return false;
  // Europe kept selling the old Clio beside the new one, and the UK didn't, so a year range doesn't settle it for these
  if(!/^(renault clio|kia sportage|honda civic)$/.test(mk+' '+nm)&&titleYears(title).some(function(r){return !r[2]&&year>=r[0]&&year<=r[1];}))return false; // makers and sellers count marks differently: a full year range settles it
  var w=normT(title.replace(/\u2160/g,' i ').replace(/\u2161/g,' ii ').replace(/\u2162/g,' iii ').replace(/\u2163/g,' iv ').replace(/\u2164/g,' v ').replace(/\u2165/g,' vi ')).trim().split(' '),last=nm.split(' ').pop(),marks={},codes={},letters={},n=0,i,j,m;
  for(i=0;i<w.length;i++){
    if((m=w[i].match(/^mk(\d{1,2}|[iv]+)$/))){var a=ROMAN[m[1]]||parseInt(m[1],10);if(a){marks[a]=1;n++;}}
    if(w[i]==='mk'||w[i]==='mark'){for(j=i+1;j<w.length&&(ROMAN[w[j]]||/^[1-8]$/.test(w[j]));j++){marks[ROMAN[w[j]]||+w[j]]=1;n++;}}
    if(w[i]===last&&w[i+1]){for(j=i+1;j<w.length&&ROMAN[w[j]]&&(w[j]!=='i'||w[j+1]==='ii');j++){marks[ROMAN[w[j]]]=1;n++;}if(/^[a-l]$/.test(w[i+1])&&w[i+1]!=='i')letters[w[i+1]]=1;}
    codes[w[i]]=1;
  }
  // "Golf 5/6" and "Golf 5 6": the shape number on its own, straight after the model. Not "Golf 5 door" or "Golf 1.4"
  if(/^(golf|polo|octavia|clio)$/.test(last)&&(m=title.match(new RegExp('\\b'+last+' ([1-8](?: ?[\\/&,+-] ?[1-8]| [1-8])*)(?![\\d.]|[a-z]|[ -]?(?:x|doors?|drs?|motion|pcs?|pieces?|cyl\\w*|speed|studs?|pins?|holes?|off)\\b)','i'))))m[1].match(/\d/g).forEach(function(d){marks[+d]=1;});
  var named=false;
  for(i=0;i<list.length;i++){
    var s=list[i],hit=(s[0]&&marks[s[0]])||(s[1]&&letters[s[1]])||(s[2]&&s[2].split(' ').some(function(c){return codes[c];}));
    if(hit){named=true;if(year>=s[3]&&year<=s[4])return false;}
  }
  return named;
}
// In a changeover year the reg can't tell us which shape the car is, so say so. Years match the tables on the car pages.
var CHANGE={
 'volkswagen transporter':[[2015,"T5","T6"]],
 'audi a3':[[2012,"8P","8V"],[2020,"8V","8Y"]],
 'audi a4':[[2008,"B7","B8"],[2015,"B8","B9"]],
 'bmw 1 series':[[2011,"E81","F20"],[2019,"F20","F40"]],
 'bmw 3 series':[[2012,"E90","F30"],[2013,"E92","F30"],[2019,"F30","G20"]],
 'bmw x5':[[2006,"E53","E70"],[2007,"E53","E70"],[2013,"E70","F15"],[2018,"F15","G05"]],
 'ford fiesta':[[2008,"Mk6","Mk7"],[2017,"Mk7","Mk8"]],
 'ford focus':[[2004,"Mk1","Mk2"],[2011,"Mk2","Mk3"],[2018,"Mk3","Mk4"]],
 'honda civic':[[2011,"8th generation","9th generation"],[2012,"8th generation","9th generation"],[2017,"9th generation","10th generation"],[2022,"10th generation","11th generation"]],
 'kia sportage':[[2010,"Second generation","Third generation"],[2016,"Third generation","Fourth generation"],[2021,"Fourth generation","Fifth generation"],[2022,"Fourth generation","Fifth generation"]],
 'mercedes benz c class':[[2007,"W203","W204"],[2014,"W204","W205"],[2021,"W205","W206"]],
 'nissan juke':[[2019,"F15","F16"]],
 'nissan qashqai':[[2013,"J10","J11"],[2014,"J10","J11"],[2021,"J11","J12"]],
 'peugeot 208':[[2019,"First 208","Second 208"]],
 'renault clio':[[2012,"Clio 3","Clio 4"],[2013,"Clio 3","Clio 4"],[2019,"Clio 4","Clio 5"]],
 'skoda octavia':[[2013,"Mk2","Mk3"],[2020,"Mk3","Mk4"]],
 'toyota prius':[[2009,"XW20","XW30"],[2015,"XW30","XW50"],[2016,"XW30","XW50"]],
 'toyota yaris':[[2011,"XP90","XP130"],[2020,"XP130","XP210"]],
 'vauxhall astra':[[2009,"Astra H","Astra J"],[2015,"Astra J","Astra K"],[2021,"Astra K","Astra L"]],
 'vauxhall corsa':[[2006,"Corsa C","Corsa D"],[2014,"Corsa D","Corsa E"],[2019,"Corsa E","Corsa F"]],
 'volkswagen golf':[[2008,"Mk5","Mk6"],[2009,"Mk5","Mk6"],[2012,"Mk6","Mk7"],[2013,"Mk6","Mk7"],[2020,"Mk7","Mk8"]],
 'volkswagen polo':[[2009,"9N","6R"],[2017,"6R","AW"]]
};
// Big vans were sold with front, rear or all-wheel drive, and the reg lookup doesn't say which
function hasDriveTypes(v,part){
  var mk=normT(v&&v.make).trim(),md=normT(v&&v.model),y=parseInt(v&&v.year,10);
  if(!/\bclutch|flywheel|gearbox|driveshaft|\bcv (joint|boot)|wheel bearing|abs sensor/i.test(part)||detectSearchType(part)==='partnumber')return false;
  if(mk==='ford')return / transit /.test(md)&&!/ (custom|connect|courier) /.test(md);
  return (/^(vw|volkswagen)$/.test(mk)&&/ crafter /.test(md)&&y>=2017)||(mk==='renault'&&/ master /.test(md)&&y>=2010)||(mk==='vauxhall'&&/ movano /.test(md)&&y>=2010&&y<=2021)||(mk==='nissan'&&/ nv400 /.test(md));
}
function driveNote(v,part){return hasDriveTypes(v,part)?'<strong>Check which wheels drive your van.</strong> These vans came with front, rear or all-wheel drive, and this part can be different for each.':'';}
function titleDrive(title){
  var t=normT(title),o=[];
  if(/ (fwd|front wheel drive) /.test(t))o.push('front');
  if(/ (rwd|rear wheel drive) /.test(t))o.push('rear');
  if(/ (awd|4wd|4x4|all wheel drive) /.test(t))o.push('all');
  return o.length===1?'This one is for '+o[0]+'-wheel drive only':'';
}
function shapeNote(v,part){
  var mk=normT(v&&v.make).trim(),year=parseInt(v&&v.year,10),nm=modelNames(v||{})[0];
  if(mk==='vw')mk='volkswagen';if(mk==='mercedes')mk='mercedes benz';
  var c=nm&&(CHANGE[mk+' '+nm]||[]).filter(function(x){return x[0]===year;})[0];
  if(isUniversalPart(part)||isFluidPart(part)||isTyreSearch(part)||detectSearchType(part)==='partnumber')return '';
  if(mk==='mercedes benz'&&nm==='sprinter'&&!c)return '<strong>Check your van\'s weight.</strong> These match a 3.5 tonne Sprinter. Lighter and heavier ones can have different brakes and suspension, so match the part number.';
  if(!c)return '';
  var w=String(v.model||'').split(' ');
  return '<strong>Check which shape you have.</strong> A '+year+' '+esc(v.make+' '+w[0]+(/^(series|class)$/i.test(w[1]||'')?' '+w[1]:''))+' can be the '+c[1]+' or the '+c[2]+', and many parts are different.';
}
// Sellers sometimes tick the wrong year on eBay. The mark straight after the model name ("Fiesta Mk4 Ka Mk1" is a Ka Mk1)
// is compared with what most other listings for this car say.
function marksOf(title,v){
  var t=normT(String(title||'').replace(/\d[.,]\d\w*|\b\d[ -]?(?:door|dr|speed|pcs?|pieces?)\b/gi,' x ')),out=[];
  modelNames(v).some(function(n){
    var i=t.indexOf(' '+n+' mk');if(i===-1)i=t.indexOf(' '+n+' mark ');
    if(i===-1)return false;
    var w=t.slice(i+n.length+2).trim().split(' '),nums=[],j,x;
    for(j=0;j<w.length;j++){
      x=w[j].replace(/^mk/,'');
      if(!x||x==='mark')continue;
      if(/^[1-9]$/.test(x)||/^mk1[0-2]$/.test(w[j]))nums.push(+x);else if(ROMAN[x])nums.push(ROMAN[x]);else break;
    }
    if(nums.length)for(j=Math.min.apply(null,nums);j<=Math.max.apply(null,nums);j++)out.push(j);
    return true;
  });
  return out;
}
function usualMark(titles,v){
  var seen={},n={},best=0,next=0;
  titles.forEach(function(t){var k=normT(t);if(seen[k])return;seen[k]=1;marksOf(t,v).forEach(function(m){n[m]=(n[m]||0)+1;});});
  Object.keys(n).forEach(function(m){if(!best||n[m]>n[best]){next=best;best=+m;}else if(!next||n[m]>n[next])next=+m;});
  return best&&n[best]>=2&&n[best]>=2*(n[next]||0)?best:0;
}
function oddMark(title,usual,v){
  var m=usual?marksOf(title,v):[],y=parseInt(v&&v.year,10);
  if(!m.length||m.indexOf(usual)!==-1)return 0;
  if(titleYears(title).some(function(r){return y>=r[0]&&y<=r[1];}))return 0; // makers' marks are counted differently: a year in the title settles it
  return m[0];
}
// The reg lookup doesn't say car or motorbike, so go by make and model. Only names no car has used.
function isMotorbike(v){
  var mk=normT(v&&v.make).trim(),m=normT(v&&v.model).trim(),y=parseInt(v&&v.year,10);
  if(/^(yamaha|kawasaki|ducati|ktm|harley( davidson)?|aprilia|vespa|lambretta|gilera|derbi|royal enfield|moto guzzi|mv agusta|husqvarna|husaberg|benelli|sym|kymco|lexmoto|keeway|sinnis|zontes|hyosung|cagiva|buell|bimota|norton|bsa|indian|gas ?gas|sherco|beta|rieju|italjet|fantic|mash|mutt|herald|bullit|super soco|sur ?ron|cfmoto|voge)( |$)/.test(mk))return !/x bow/.test(m);
  if(mk==='piaggio')return !/porter|ape/.test(m);
  if(mk==='triumph')return y>=1985;
  if(mk==='honda')return /^(xl|xr|xrv|cb|cbr|cbf|cbx|crf|vfr|vtr|vt|vf|nc|nt|ntv|pcx|gl|st|cmx|msx|ww|nsc|nss|nsr|anc|anf|afs|cg|adv|mtx|mbx|sh)( ?\d+[a-z]*)?( |$)|^(cr|cd|c|nx|ns) ?\d{2,4}|^x adv|africa twin|varadero|transalp|gold ?wing|hornet|fireblade|blackbird|deauville|pan european|forza|super cub/.test(m);
  if(mk==='suzuki')return /^(gsx|gsxr|gsf|gs|gn|gz|dl|sv|rm|rmz|drz|dr|an|uh|vz|vl|vs|vzr|rf|tl|uk|rg|ts|ltz|fl) ?\d+|^(gsx|dr|rm) [a-z]{1,2} ?\d|bandit|hayabusa|burgman|v strom|intruder|marauder|gladius|inazuma/.test(m);
  if(mk==='bmw')return /^[rkfgcs] ?\d{3,4}( |$|[a-z])|^m ?1000|^ce ?0[24]|^r nine ?t/.test(m);
  if(mk==='peugeot')return /speedfight|vivacity|tweet|kisbee|django|ludix|satelis|citystar|elystar|jet ?force|looxor|metropolis/.test(m);
  return false;
}
function shapeWarn(part){
  if(/wear sensor/i.test(part))return '⚠ Check your car has a wear sensor, then match the plug and cable to your old one';
  return '⚠ '+(/pads?$/i.test(part)?'Match the shape to your old pads':'Match the size and shape to your old part')+'. Your car can come with different versions';}
function isBrakePart(p){return isSafetyPart(p)&&/\bbrake|caliper/i.test(p);}
// VW, Audi, Seat and Skoda numbers start with the car they were made for: 8J is the TT up to 2014, 1K the Golf Mk5.
// eBay ticks older ones for newer cars. Pads and discs are left out because newer cars really do share them.
var VAG_NEW={golf:2014,polo:2018,tt:2015,a3:2014,leon:2014,octavia:2014,ibiza:2018,passat:2016,superb:2016,tiguan:2018,a1:2019};
var VAG_OLD={'1J':2006,'1K':2013,'1T':2015,'1P':2012,'1Z':2013,'1U':2010,'3C':2015,'5K':2013,'5N':2017,'8N':2006,'8J':2014,'8L':2003,'8P':2013,'8Z':2005,'8X':2018,'6N':2002,'6K':2002,'6E':2005,'6Q':2009,'6L':2009,'6R':2017,'6C':2017,'6J':2017,'5J':2014};
var VAG_GONE=[[/\bgolf plus\b/i,'Golf Plus',2014],[/\bbora\b/i,'Bora',2005],[/\bgolf (plus )?(mk ?)?(iv|4|v|5)\b/i,'Golf Mk4 or Mk5',2009],[/\bvento\b/i,'Vento',1998],[/\blupo\b/i,'Lupo',2005],[/\ba2\b/i,'Audi A2',2005],[/\bcordoba\b/i,'Cordoba',2009],[/\bfox\b/i,'Fox',2011],[/\bnew beetle\b/i,'New Beetle',2010],[/\baltea\b/i,'Altea',2015]];
function oldVag(title,part,v){
  var mk=normT(v&&v.make).trim(),y=parseInt(v&&v.year,10),nm=modelNames(v||{})[0],t=String(title||''),m,old='',end=0,fresh=false;
  if(!/^(vw|volkswagen|audi|seat|skoda)$/.test(mk)||!y||!(y>=VAG_NEW[nm])||!(isArmSearch(part)||isCaliperSearch(part)||isShockSearch(part)||/coil spring|heater matrix/i.test(part)))return '';
  var re=/\b(\d[A-Z])([0-9A-Z]) ?(\d{3}) ?(\d{3})(?: ?[A-Z]{1,2})?\b/g;
  while((m=re.exec(t.toUpperCase()))){var e=m[2]==='0'&&VAG_OLD[m[1]];if(e&&e<y){if(e>=end){end=e;old=m[1]+'0'+m[3]+m[4];}}else fresh=true;}
  if(fresh)return '';
  if(old)return 'Part number '+old+' is from an older shape (up to about '+end+'). Ask the seller to check your reg first';
  if(/\b(mk ?[78]|vii|viii|mqb)\b/i.test(t)||titleYears(t).some(function(r){return !r[2]&&y>=r[0]&&y<=r[1];}))return '';
  var g=VAG_GONE.filter(function(x){return x[2]+3<y&&x[0].test(t);})[0];
  return g?'Title also lists the '+g[1]+', so this may be for an older shape. Ask the seller to check your reg first':'';
}
function isDoubtful(text){return /older shape|^Not confirmed/.test(text||'');}
function fitOf(title,part,v,ebayFit){
  if(detectSearchType(part)!=='partnumber'&&(wrongShape(title,v)||wrongRover(title,v)))return {level:'wrong'};
  if(isClutchPart(part)&&!/shaft|joint/i.test(part)&&/drive ?-?shaft|\bcv ?-?(joint|boot)/i.test(title||''))return {level:'wrong'};
  var eng=isEnginePart(part)?engineCheck(title,v):'';
  if(eng==='wrong')return {level:'wrong'};
  var want=partEnd(part),got=partEnd(title);
  if(want&&got&&want!==got)return {level:'wrong'};
  if(!vehicleMakeOK(title,v&&v.make))return {level:'wrong'};
  var yr0=parseInt(v&&v.year,10),ys0=titleYears(title);
  if(yr0&&ys0.length&&!ys0.some(function(r){return yr0>=r[0]&&yr0<=r[1];}))return {level:'wrong'};
  // eBay's fit list is loose for these: it ticks kits made for other makes and older shapes
  if(isDustKit(part)&&!titleNamesModel(title,v))return {level:'check',text:'Title doesn\'t name your model. Ask the seller to check it against your reg'};
  if(ebayFit==='exact'){
    var stale0=oldVag(title,part,v);if(stale0)return {level:'match',years:false,doubt:true,text:stale0};
    // "2006 on" with no end date, on a much newer car, is often a part for the shape before
    var fresh=ys0.some(function(r){return yr0>=r[0]&&yr0<=r[1]&&!(r[2]&&yr0-r[0]>8);}),old=yr0&&ys0.length&&!fresh?Math.max.apply(null,ys0.map(function(r){return r[0];})):0;
    return {level:'match',years:eng!=='unknown'&&!old,text:'eBay lists this for your '+[v.year,v.make].join(' ')+' '+shortModel(v)+(eng==='unknown'?'. Check your engine size':'')+(old?'. The title says from '+old+', so check it isn\'t for an older shape':'')};
  }
  if(detectSearchType(part)==='partnumber')return titleHasNumber(title,part)?{level:'match',years:false,text:'Title shows part number '+part}:{level:'check',text:'eBay found this for your number, but the title doesn\'t show it. Check with the seller first'};
  if(isOilPart(part))return {level:'check',text:'Check your handbook for the right oil spec'};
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
  // brakes, steering and suspension: a model name alone is not enough for a green tick
  var stale1=oldVag(title,part,v);if(stale1)return {level:'match',years:false,doubt:true,text:stale1};
  if(year&&isSafetyPart(part))return {level:'match',years:false,text:'Not confirmed for a '+year+'. The title names your model but no year, so ask the seller to check your reg'};
  return {level:'match',years:false,text:'Title lists your model. Check the year'};
}
function openPic(img){
  var d=document.createElement('div');d.className='picbox';
  var big=document.createElement('img');big.src=img.src.replace(/s-l\d+\./,'s-l1600.');big.alt=img.alt;
  big.onerror=function(){big.onerror=null;big.src=img.src;};
  var p=document.createElement('p');p.textContent='Compare the shape, the pipes and the part number with your old part. Photos can be stock pictures. Tap to close.';
  d.appendChild(big);d.appendChild(p);d.onclick=function(){d.remove();};document.body.appendChild(d);
}
// Breakers put the year of the car a used part came off in the title ("BMW X5 Starter Motor 2007").
// Wrong when that car was a different shape, or, if we don't hold the shapes, more than 4 years apart.
function usedWrongYear(title,v){
  var year=parseInt(v&&v.year,10),ys=String(title||'').match(/\b(?:19[89]|20[0-3])\d\b/g)||[];
  if(!year||titleYears(title).length||ys.length!==1)return false;
  var y=+ys[0],mk=normT(v.make).trim(),nm=modelNames(v)[0];
  if(mk==='vw')mk='volkswagen';if(mk==='mercedes')mk='mercedes benz';
  var list=nm&&SHAPES[mk+' '+nm];
  if(list)return !list.some(function(s){return year>=s[3]&&year<=s[4]&&y>=s[3]&&y<=s[4];});
  return Math.abs(year-y)>4;
}
var AFF = { amazon: 'comparemycarp-21', ebay: '5339148906', awin: '2851027' };
var LOGOS = {
  'GSF Car Parts': '<img alt="GSF Car Parts" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQBAMAAAB8P++eAAAAElBMVEX7/v377+/mQ0nsGyPvGCTmGSQyW669AAAEyUlEQVR42u2WTW8byRGGn2oO1mIcc7pIAZaUrDScFZA9WRK598RGfvYmQu6SRSNAsIDXHEp7ULwx2TX2QaNNyMphSH0kPuSYg+cy3dVvVXVXvVXdMuZ/+wJfgF+AnwEGNBShVEW10L4AYagqpQAg9CnIAMRXV8U5jFezHOhHzuedY4PSIgA+Q8YgXnLuBjJ4YZICX18Y6Hh6MFn77fRai4HzlAD8oqyLy/2LCjAbXVQtTg6LWWcPQv7V3wyAhn9+e8m0XW86K1sDtWlPrRdrCWnuvf3Ujn1+f+ZIAPysupMs/hLutTZCFyMAkh7Eax79M1GMhGF/+NvWhAKwOjdAFXB7AM1ALgBkSEwGGCB6/GcDv1M3Mlbt0rAUfsQg5cCoVmt1sj8ATMlmB0sAHSfbP3xrG4fxeDNMkCRaiLiB9Be5Bz/Z7OjNNFNVBajNA5D51QdAjq2OICWwMJgfpZNazwBiTKtySrDoQHRzdX4ajb4ZA55e5zNLLSPQsopkwQE65oKpGUI08IpRFd8B/zoDBjlZXhsQ+3Xv+4cR9spe1Zv0yMDIKN4CTMPFJj8SrfV+cq9GSzNwWd1bUwzwqvO5mskfyA41/gd7JBJsBiDyoMrSGpkeWXTiOsF36h6/0/iIFBI3e1zmiQ1hYp90+I41KfoROF6RkX9olYYzYAHQS4lvfE2KzhhIic5vbn73AzS/7FB29aBqoLm+ttGT5z+0vp72mua6gQASwRcqlyYXbQSTcXm3ZfPUHqaYAaRJjPFZugtw/pmWMlDAP7x+Nj21DaXf5JP/BvoxQEqnbRNo1U4TEB/WjIZ1ctduW/ak9fhxCjv6QKCD+CDMj12vTu4l0n9kB4htfoKlj+GnVxukHB75cDPZbn9FoaEgOKtp/qllAaJHVnT67aT/+wggdWBlZDFJxL47F5Kio1kuiwFCUhnMRCHmNUla4rqRxsuJ0jmellOTXrGcKGPrhVJYzRTNjQyKujwvpzoGKJEhcDmGRR/AQ7mcHAS1zKgOzuxPL6/e1cOFoaPlKTKwH7M4NTSBOChkQ9OzCk7H/0ivFgkLLxLwdQrFW8McxJHVjMwhSfQUjTdITDWoW26BKCR18bqYzcTDVZyblsq55CCv4hLZVp+IR+Rl3CaLcjJs75lcBvFA3PJ5fleUHpmAMQfxyXjhhFUF3r8aI9HwczrwIYmJA1U9AM2r12G2NrFQPIrDoo54ssiAOSnxAgaaV3FIEMSlfva9tT1ee4j2o80xsEODd5n66xkZEOfLeYKEAYWzfXzGAiG6FbCaHSBOQD7FRapUVCOi6Q1QuahiEufPAE8cQYDVKCaNcXsEfhIdkFr/+DIK4n9leZLXGqCzS/MJ/fVRPfo7Xd012bmN4k+/2qq7vyokbHWfNvr0OY2MAYned0slbigJNFlEclM3aO+fDMDd6kiYtkWYClsR3YaX+4s+kqeKuL4Lo4loAlWKahFCPxgfSyIy1Z70S2ro7EHYkdv9Ci+vu1tbIjfcXNNA4z/vyM3tTdN0d3Pr7IHUu9G6W43qdfe2fi5uFEbzS6NPmvpJfN/c1InOHpBf2xPbS9zsvN+6se7HA7ltKHu2dfvx4H3Yzc1B1o/hEqa6abES79uy5K1Qvrya/0+B/wZtcT8pPfB/lAAAAABJRU5ErkJggg=="/>',
  'eBay': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><text x="49" y="28" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" font-style="italic"><tspan fill="#E53238">e</tspan><tspan fill="#0064D2">b</tspan><tspan fill="#F5AF02">a</tspan><tspan fill="#86B817">y</tspan></text></svg>',
  'Amazon': '<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg"><text x="0" y="24" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#232F3E">amazon</text><path d="M5,30 Q40,38 80,30" stroke="#FF9900" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  'Demon Tweeks': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="8" width="100" height="24" rx="3" fill="#000"/><text x="6" y="20" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#E30613">DEMON</text><text x="6" y="30" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#fff">TWEEKS</text></svg>',
  'The Green Spark Plug Company': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="20" r="11" fill="#1a7a3a"/><text x="9" y="25" font-family="Arial,sans-serif" font-weight="900" font-size="12" fill="#fff">GS</text><text x="30" y="17" font-family="Arial,sans-serif" font-weight="800" font-size="8" fill="#1a7a3a">GREEN SPARK</text><text x="30" y="28" font-family="Arial,sans-serif" font-weight="800" font-size="8" fill="#1a1a1a">PLUG CO.</text></svg>',
  'Japspeed UK': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="8" width="100" height="24" rx="3" fill="#1a1a1a"/><text x="6" y="26" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#E30613">JAP</text><text x="38" y="26" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#fff">SPEED</text></svg>',
  '4x4 Predator': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="8" width="100" height="24" rx="3" fill="#3a4a1a"/><text x="5" y="26" font-family="Arial,sans-serif" font-weight="900" font-size="11" fill="#FFD100">4x4 PREDATOR</text></svg>',
  'Tyres UK': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="20" r="11" fill="#1a1a1a"/><circle cx="14" cy="20" r="5" fill="none" stroke="#FFD100" stroke-width="2"/><text x="30" y="25" font-family="Arial,sans-serif" font-weight="900" font-size="11" fill="#1a1a1a">TYRES UK</text></svg>',
  'mytyres.co.uk': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="20" r="11" fill="#1a1a1a"/><circle cx="14" cy="20" r="5" fill="none" stroke="#FFD100" stroke-width="2"/><text x="30" y="17" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#1a1a1a">my</text><text x="30" y="28" font-family="Arial,sans-serif" font-weight="900" font-size="8" fill="#E30613">tyres</text></svg>',
  'My Motor World': '<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="20" r="11" fill="#E30613"/><text x="14" y="23.4" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#fff">MW</text><text x="30" y="17" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#1a1a1a">MOTOR</text><text x="30" y="29" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#1a1a1a">WORLD</text></svg>'
};
// === ALL_SUPS: ONLY your 10 approved affiliate partners ===
var ALL_SUPS = [
  // LIVE: eBay (via cmcp-ebay Worker)
  {n:'eBay', live:true, type:'marketplace'},
  // LIVE: Awin product-feed partners — appear automatically when feed has matching products
  {n:'GSF Car Parts', feedOnly:true, type:'feed'},
  {n:'The Green Spark Plug Company', feedOnly:true, type:'feed'},
  {n:'Tyres UK', feedOnly:true, type:'feed'},
  {n:'Japspeed UK', feedOnly:true, type:'feed'},
  {n:'4x4 Predator', feedOnly:true, type:'feed'},
  // SEARCH-LINK affiliate partners (Awin/Amazon)
  {n:'Amazon', type:'marketplace', url:function(p,v){return 'https://www.amazon.co.uk/s?k='+encodeURIComponent(p+' '+v)+'&tag='+AFF.amazon;}},
  {n:'Demon Tweeks', type:'retailer', url:function(p,v){return 'https://www.awin1.com/cread.php?awinmid=6538&awinaffid='+AFF.awin+'&clickref=cmcp&p='+encodeURIComponent('https://www.demon-tweeks.com/uk/search/?text='+encodeURIComponent(p));}},
  {n:'My Motor World', type:'retailer', url:function(p,v){return 'https://www.awin1.com/cread.php?awinmid=47487&awinaffid='+AFF.awin+'&clickref=cmcp&p='+encodeURIComponent('https://www.mymotorworld.com/catalogsearch/result/?q='+encodeURIComponent(p));}},
  {n:'mytyres.co.uk', type:'specialty', url:function(p,v){return 'https://www.awin1.com/cread.php?awinmid=4118&awinaffid='+AFF.awin+'&clickref=cmcp&p='+encodeURIComponent('https://www.mytyres.co.uk/cgi-bin/rshop.pl?fns=search&w='+encodeURIComponent(p));}}
];
var ALL_SUPS = [
  // LIVE: eBay (via cmcp-ebay Worker)
  {n:'eBay', live:true, type:'marketplace'},
  // LIVE: Awin product-feed partners — appear automatically when feed has matching products
  {n:'GSF Car Parts', feedOnly:true, type:'feed'},
  {n:'The Green Spark Plug Company', feedOnly:true, type:'feed'},
  {n:'Tyres UK', feedOnly:true, type:'feed'},
  {n:'Japspeed UK', feedOnly:true, type:'feed'},
  {n:'4x4 Predator', feedOnly:true, type:'feed'},
  // SEARCH-LINK affiliate partners (Awin/Amazon)
  {n:'Amazon', type:'marketplace', url:function(p,v){return 'https://www.amazon.co.uk/s?k='+encodeURIComponent(p+' '+v)+'&tag='+AFF.amazon;}},
  {n:'Demon Tweeks', type:'retailer', url:function(p,v){return 'https://www.awin1.com/cread.php?awinmid=6538&awinaffid='+AFF.awin+'&clickref=cmcp&p='+encodeURIComponent('https://www.demon-tweeks.com/uk/search/?text='+encodeURIComponent(p));}},
  {n:'My Motor World', type:'retailer', url:function(p,v){return 'https://www.awin1.com/cread.php?awinmid=47487&awinaffid='+AFF.awin+'&clickref=cmcp&p='+encodeURIComponent('https://www.mymotorworld.com/catalogsearch/result/?q='+encodeURIComponent(p));}},
  {n:'mytyres.co.uk', type:'specialty', url:function(p,v){return 'https://www.awin1.com/cread.php?awinmid=4118&awinaffid='+AFF.awin+'&clickref=cmcp&p='+encodeURIComponent('https://www.mytyres.co.uk/cgi-bin/rshop.pl?fns=search&w='+encodeURIComponent(p));}}
];
var PRESTIGE_MAKES=['Bentley','Ferrari','Lamborghini','Rolls-Royce','Rolls Royce','Maserati','Aston Martin','McLaren','Porsche','Range Rover','Land Rover','Jaguar','Lotus','Lexus','Tesla','Audi','BMW','Mercedes','Mercedes-Benz'];
function isPrestigeMake(makeName){
  if(!makeName)return false;
  var m=makeName.toString().toLowerCase();
  for(var i=0;i<PRESTIGE_MAKES.length;i++){
    if(m.indexOf(PRESTIGE_MAKES[i].toLowerCase())!==-1)return true;
  }
  return false;
}
function shopGroups(cards){
  var out=[],by={};
  cards.forEach(function(r){
    var n=r.sup.n,g=by[n];
    if(!g){g=by[n]={n:n,first:[],more:[],live:r.isLive};out.push(g);}
    (g.first.length&&!(r.kitPart&&!r.kitMore&&g.first[0].kitPart)?g.more:g.first).push(r);
  });
  return out;
}
// How each shop takes payment, checked on the shops' own pages in Dec 2026. Pay-later options (Klarna, Clearpay) are left out:
// they are credit, and advertising credit in the UK has its own rules.
var PAY_WAYS={'eBay':['Visa','Mastercard','PayPal','Apple Pay','Google Pay'],'GSF Car Parts':['Visa','Mastercard','Amex','PayPal','Apple Pay','Google Pay'],'My Motor World':['Visa','Mastercard','Amex','PayPal','Apple Pay','Google Pay']};
function payBar(n){var w=PAY_WAYS[n];return w?'<div class="paybar"><span class="payt">Pay '+(n==='GSF Car Parts'?'GSF':n)+' with</span>'+w.map(function(x){return '<span class="payw">'+x+'</span>';}).join('')+'</div>':'';}
function shopBar(groups){
  if(groups.length<2)return '';
  var priced=groups.filter(function(g){return g.live;}).length,links=groups.length-priced;
  var t=priced?priced+' shop'+(priced===1?'':'s')+' with prices'+(links?', '+links+' more to check':''):links+' shops to check';
  return '<div class="shopbar"><div class="shopbar-t">'+t+'</div><div class="shopbar-g">'+groups.map(function(g,i){
    var r=g.first[0],from='',low;
    // GSF lists one filter of each type first, so its first price is not always its lowest
    if(g.live&&r.isGsf&&!r.kitPart){
      low=g.first.concat(g.more).filter(function(x){return x.fit===r.fit;}).sort(function(a,b){return rowCost(a,a.part)-rowCost(b,b.part);})[0];
      if(low&&rowCost(low,low.part)<rowCost(r,r.part)){r=low;from='from ';}
    }
    var logo='<span class="shopt-l">'+(LOGOS[g.n]||esc(g.n))+'</span>';
    if(g.live)return '<button type="button" class="shopt" aria-label="'+esc(g.n)+' '+from+'£'+Number(r.totalPrice||r.price).toFixed(2)+'" onclick="goTo(\'shop'+i+'\')">'+logo+(r.kitPart?'<i>Filters from £'+Math.min.apply(null,g.first.map(function(x){return Number(x.totalPrice||x.price);})).toFixed(2)+'</i>':'<b>'+(from?'<small>from</small> ':'')+'£'+Number(r.totalPrice||r.price).toFixed(2)+'</b>'+(unitText(r.partTitle,r.part)?'<i>'+unitText(r.partTitle,r.part)+'</i>':isTyreSearch(r.part)&&tyreCount(r.partTitle)>1?'<i>for '+tyreCount(r.partTitle)+' tyres</i>':''))+'</button>';
    return '<a class="shopt" href="'+esc(r.url)+'" target="_blank" rel="sponsored noopener" aria-label="Check price at '+esc(g.n)+'" onclick="trackClick(\''+esc(g.n.replace(/[\'\\]/g,''))+'\',\''+esc(r.part.replace(/[\'\\]/g,''))+'\',0)">'+logo+'<i>Check price →</i></a>';
  }).join('')+'</div></div>';
}
function toggleMore(btn,id){
  var m=document.getElementById(id),open=m.hidden;
  m.hidden=!open;btn.setAttribute('aria-expanded',open);
  btn.textContent=open?btn.getAttribute('data-less'):btn.getAttribute('data-more');
}
// Used by the Parts by Car pages (tools/build_cars.py copies it from here)
function gsfNearTop(top,gsf){return Number(top)>0&&Number(gsf)<Number(top)*3;}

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
