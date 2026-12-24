const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:740}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.route('**/api.deezer.com/**',r=>r.abort());
await p.click('[data-a=start]');await p.click('[data-a=play]');await p.waitForSelector('.err');console.log(await p.textContent('.err'));
await p.unroute('**/api.deezer.com/**');await p.click('[data-a=swap]');await p.waitForTimeout(1500);await p.click('[data-a=play]');await p.waitForTimeout(3000);
console.log('recovered',await p.evaluate(()=>[app.className,document.querySelector('.err')?.textContent]));
await p.reload();await p.waitForTimeout(500);console.log('resume',await p.textContent('h2'));await b.close()})()
