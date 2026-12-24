# usage: python scripts/compare.py <capture dir> route=name ...   (needs `npm start` running)
import sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
cap=sys.argv[1]; os.makedirs('/tmp/cmp',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    for arg in sys.argv[2:]:
        route,name=arg.split('=')
        for dev,w in (('desktop',1440),('tablet',768),('mobile',390)):
            pg=b.new_page(viewport={'width':w,'height':900})
            pg.goto('http://localhost:3000'+route)
            pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)}")
            pg.wait_for_timeout(1200); pg.screenshot(path='/tmp/cmp/a.png',full_page=True)
            a=Image.open(f'{cap}/screenshots/{name}-{dev}.png').convert('RGB'); m=Image.open('/tmp/cmp/a.png').convert('RGB')
            c=Image.new('RGB',(a.width+m.width+30,max(a.height,m.height)),(255,0,255))
            c.paste(a,(0,0)); c.paste(m,(a.width+30,0))
            s=min(1,1100/c.width, 2400/c.height)
            c.resize((int(c.width*s),int(c.height*s))).save(f'/tmp/cmp/{name}-{dev}.jpg',quality=80)
            print(name,dev,'target',a.height,'ours',m.height,'overflow',pg.evaluate('document.documentElement.scrollWidth')>w)
            pg.close()
    b.close()
