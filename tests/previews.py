import json,urllib.request,time
from concurrent.futures import ThreadPoolExecutor
def f(v):
    try:
        for _ in range(3):
            r=json.load(urllib.request.urlopen(f"https://api.deezer.com/track/{v['i']}",timeout=15))
            if 'error' not in r:break
            time.sleep(3)
        time.sleep(.2)
        q=urllib.request.Request(r['preview'],headers={'Range':'bytes=0-99'});c=urllib.request.urlopen(q,timeout=15).status
        return v,c in(200,206) and 'DE' in r.get('available_countries',['DE'])
    except Exception as e:return v,repr(e)
with ThreadPoolExecutor(8) as e:R=list(e.map(f,json.load(open(__file__.rsplit('/',1)[0]+'/../src/songs.json'))))
print(len(R),'bad',[(v['a'],v['t'],k) for v,k in R if k is not True])
