const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:740}}),err=[];
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.screenshot({path:__dirname+'/1.png'});
const c=a=>p.click(`[data-a=${a}]`),st=()=>p.evaluate(()=>{const d=JSON.parse(localStorage['rillenjahr-1']);return d.S}),songs=await p.evaluate(()=>JSON.parse(document.getElementById('songs').textContent));
await c('start');await c('play');await p.waitForTimeout(4000);
console.log('audio',await p.evaluate(()=>[document.querySelector('.bar i').style.width,app.className,document.querySelector('.err')?.textContent]));
await p.screenshot({path:__dirname+'/2.png'});
let n=0,seen={};while(n++<80){let s=await st();if(!s||s.ph==='end')break;
 const L=s.players[s.turn].line,y=songs[s.song].y;let ok=L.findIndex(i=>songs[i].y>y);if(ok<0)ok=L.length;
 const good=n%3!==0,pick=good?ok:(ok+1)%(L.length+1);
 await p.click(`.slot[data-i="${pick}"]`);if(n==5)await p.screenshot({path:__dirname+'/3.png',fullPage:true});await c('lock');
 if(!good&&await p.$('[data-a=obj]')){await c('obj');await p.click(`.slot[data-i="${ok}"]`);await c('objlock')}else await c('show');
 let r=await st();const l=r.players.every(q=>q.line.every((v,i)=>!i||songs[q.line[i-1]].y<=songs[v].y));if(!l)err.push('order');
 const t=await p.textContent('h2');seen[t]=(seen[t]||0)+1;if(good&&t!=='Richtig!')err.push('verdict '+t);
 if(n==5){await c('bonus');await p.screenshot({path:__dirname+'/4.png'})}
 await c('next')}
console.log(n,seen,(await p.textContent('h1')),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth));await p.screenshot({path:__dirname+'/5.png'});
console.log('errors',err);await b.close()})()
