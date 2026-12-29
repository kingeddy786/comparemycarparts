#!/usr/bin/env python3
"""Fetches today's GSF and My Motor World prices for the part numbers in part_numbers.py. Runs daily from .github/workflows/prices.yml"""
import json,os,re,sys,datetime,urllib.request
sys.path.insert(0,os.path.dirname(__file__)); from part_numbers import clean,KIND
API=os.environ.get('FEEDS','https://cmcp-feeds.idris-b19.workers.dev'); OUT='tools/prices.json'
nums=sorted({n for rows in clean().values() for r in rows for n in r}); got={}
# Two makers can use the same number for different parts, so the name must be the part we want
kind={n:KIND[k[1]] for k,rows in clean().items() for r in rows for n in r}
right=lambda n,name:re.search(kind[n],name,re.I) and not re.search(r'\brear\b',name,re.I)
def get(path):
    r=urllib.request.Request(API+path,headers={'User-Agent':'comparemycarparts-prices','Accept':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=40))['products']
ok_link=lambda u:str(u).startswith('https://www.awin1.com/')
for i in range(0,len(nums),15):
    q=','.join(nums[i:i+15])
    for p in get('/api/gsf-test?mpn='+q): p['shop']='GSF'; got.setdefault(p['matched'],[]).append(p)
    for p in get('/api/shops?mpn='+q):
        if p.get('shop')=='My Motor World': p['shop']='MMW'; got.setdefault(p['matched'],[]).append(p)
res={}
for n,ps in got.items():
    if n not in nums: continue
    for p in ps:
        if p.get('in_stock')!=1 or not float(p.get('price') or 0)>1 or not ok_link(p.get('deep_link')) or not right(n,p['name']): continue
        b=p.get('brand') or ''; e=res.setdefault(n,{'brand':b}); s=p['shop']
        if e['brand'].lower().replace(' ','')!=b.lower().replace(' ',''): print('brand differs',n,e['brand'],b); continue
        if s not in e or float(p['price'])<e[s][0]: e[s]=[float(p['price']),p['deep_link'],p['name'][:120]]
old=json.load(open(OUT)) if os.path.exists(OUT) else {'items':{}}
if len(res)<0.6*max(len(old['items']),100): sys.exit(f'Only {len(res)} prices came back, so the old ones stay')
json.dump({'checked':datetime.date.today().isoformat(),'items':res},open(OUT,'w'),indent=0,sort_keys=True); print(len(res),'of',len(nums),'numbers have a price')
