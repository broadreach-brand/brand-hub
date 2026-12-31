# Makes the public copy of the hub. Usage: python3 tools/public.py <folder with the hub's files> <this repository's folder> [projects.json with PUBLIC projects only]
import shutil,os,sys,json
S,D=sys.argv[1:3]
git=os.path.join(D,'.git')
os.makedirs(D,exist_ok=True)
for n in os.listdir(D):
    if n not in('.git','tools'):
        q=os.path.join(D,n);shutil.rmtree(q) if os.path.isdir(q) else os.remove(q)
shutil.copytree(S,D,dirs_exist_ok=True,ignore=shutil.ignore_patterns('README.md'))
h=open(D+'/index.html').read();k='<meta charset="utf-8">\n';assert h.count(k)==1
open(D+'/index.html','w').write(h.replace(k,k+'<meta name="robots" content="noindex,nofollow">\n'))
j=open(D+'/app.js').read();a="if(!inClaude){clearTimeout(slow);pstate='ok';return refresh()}";assert j.count(a)==1
open(D+'/app.js','w').write(j.replace(a,"if(!inClaude){try{pub=await(await fetch('projects.json')).json()}catch{return fail()}clearTimeout(slow);pstate='ok';return refresh()}"))
# version stamp on scripts and styles, so browsers never mix old and new files
import re,hashlib
h=open(D+'/index.html').read()
open(D+'/index.html','w').write(re.sub(r'(src|href)="([^":?]+\.(?:js|css))"',lambda m:f'{m[1]}="{m[2]}?v={hashlib.md5(open(D+"/"+m[2],"rb").read()).hexdigest()[:8]}"',h))
# after an update, fetch the pictures and files that changed, so nobody keeps seeing old ones from their browser's saved copy
V={os.path.relpath(os.path.join(r,n),D):hashlib.md5(open(os.path.join(r,n),'rb').read()).hexdigest()[:6] for r,_,f in os.walk(D) if '/.git' not in r and '/tools' not in r for n in f if n.split('.')[-1] in('svg','jpg','png','pptx','html','md','css') and n not in('index.html','README.md')}
F="(async()=>{try{const k='brand-hub-files',old=JSON.parse(localStorage.getItem(k)||'null'),now=FILES,ch=Object.keys(now).filter(f=>!old||old[f]!==now[f]),go=old?ch:ch.filter(f=>f.startsWith('assets/flags/'));localStorage.setItem(k,JSON.stringify(now));await Promise.all(go.map(f=>fetch(f,{cache:'reload'})));document.querySelectorAll('img').forEach(i=>{const f=i.getAttribute('src');if(go.includes(f))i.src=f+'?v='+now[f]})}catch{}})();\n"
# version.txt is always read fresh. If it differs from the page that is open, the browser had an old page saved: get the new one and reload once
B=hashlib.md5((json.dumps(V)+F+open(D+'/index.html').read()).encode()).hexdigest()[:10]
open(D+'/version.txt','w').write(B)
F+="(async()=>{try{const v=(await(await fetch('version.txt',{cache:'no-store'})).text()).trim();if(v!==BUILD&&sessionStorage.getItem('brand-hub-reload')!==v){sessionStorage.setItem('brand-hub-reload',v);await fetch(location.pathname,{cache:'reload'});location.reload()}}catch{}})();\n"
open(D+'/fresh.js','w').write('const BUILD='+json.dumps(B)+';\nconst FILES='+json.dumps(V,separators=(',',':'))+';\n'+F)
h=open(D+'/index.html').read();b=h.rindex('</body>') if '</body>' in h else len(h)
open(D+'/index.html','w').write(h[:b]+f'<script src="fresh.js?v={hashlib.md5(open(D+"/fresh.js","rb").read()).hexdigest()[:8]}"></script>\n'+h[b:])
P=json.load(open(sys.argv[3])) if len(sys.argv)>3 else []
json.dump(P,open(D+'/projects.json','w'),ensure_ascii=False)
open(D+'/.nojekyll','w').close()
open(D+'/README.md','w').write('# Broad Reach brand hub\n\nBrand assets, templates and guidelines for Broad Reach teams.\nLive site: https://broadreach-brand.github.io/brand-hub/\n\n## Updating the live site\nThis site is a copy of the "Broad Reach brand hub" artifact in Claude. Update it after every change there.\n\n1. Get the current files from the artifact into a folder. Read the live artifact first, so no one else\'s change is lost.\n2. Run `python3 tools/public.py <that folder> <this folder>`. It copies the files, asks search engines not to list the site, and makes browsers load the new version.\n3. Projects set to Public in the artifact go in a JSON list, given as a third argument. Never add private projects.\n4. Commit and push to `main`. The site updates in a minute or two.\n')
print(len(P),'projects',sum(len(f) for r,_,f in os.walk(D) if '/.git' not in r),'files')
