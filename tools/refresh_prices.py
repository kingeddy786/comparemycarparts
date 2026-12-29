#!/usr/bin/env python3
"""Fetches today's GSF and My Motor World prices for the part numbers in part_numbers.py. Runs daily from .github/workflows/prices.yml"""
import json,os,sys,datetime,urllib.request
sys.path.insert(0,os.path.dirname(__file__)); from part_numbers import clean
API=os.environ.get('FEEDS','https://cmcp-feeds.idris-b19.workers.dev'); OUT='tools/prices.json'
nums=sorted({n for rows in clean().values() for r in rows for n in r}); got={}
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
        if p.get('in_stock')!=1 or not float(p.get('price') or 0)>1 or not ok_link(p.get('deep_link')): continue
        e=res.setdefault(n,{'brand':p.get('brand') or '','name':p['name']}); s=p['shop']
        if s not in e or float(p['price'])<e[s][0]: e[s]=[float(p['price']),p['deep_link']]
        if s=='GSF': e['name']=p['name']
old=json.load(open(OUT)) if os.path.exists(OUT) else {'items':{}}
if len(res)<0.6*max(len(old['items']),100): sys.exit(f'Only {len(res)} prices came back, so the old ones stay')
json.dump({'checked':datetime.date.today().isoformat(),'items':res},open(OUT,'w'),indent=0,sort_keys=True); print(len(res),'of',len(nums),'numbers have a price')
