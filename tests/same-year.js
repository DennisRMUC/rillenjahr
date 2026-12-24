// Gleiches Jahr: beide Seiten der vorhandenen Karte müssen als richtig gelten.
const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:760}});let bad=0,n=0;
await p.route('**/api.deezer.com/**',r=>r.abort());
const url='file://'+require('path').resolve(__dirname,'../index.html');await p.goto(url);
const songs=await p.evaluate(()=>JSON.parse(document.getElementById('songs').textContent));
const of=y=>songs.map((s,i)=>i).filter(i=>songs[i].y===y);
const run=async(name,line,song,pick,obj,want)=>{
 await p.evaluate(S=>localStorage.setItem('rillenjahr-1',JSON.stringify({cfg:{names:['A','B'],goal:10,range:0},S})),
  {deck:[0,1,2],used:[],goal:10,turn:0,win:null,song,pick:null,ob:null,op:null,bonus:false,ph:'turn',players:[{n:'A',chips:2,line},{n:'B',chips:2,line:[5]}]});
 await p.reload();const t=await p.textContent(`.slot[data-i="${pick}"]`);await p.click(`.slot[data-i="${pick}"]`);await p.click('[data-a=lock]');
 if(obj!=null){await p.click('[data-a=obj]');await p.click(`.slot[data-i="${obj}"]`);await p.click('[data-a=objlock]')}else await p.click('[data-a=show]');
 let got=await p.textContent('h2');n++;if(!(await p.textContent('#app')).includes('hat gewählt: '+t))got+=' (Wahl fehlt)';if(got!==want){bad++}console.log(got===want?'ok ':'FEHLER',name,'|',t,'|',got)};
const [a,c,d]=of(1965),e=of(1982)[0];
await run('davor',[a,e],c,0,null,'Richtig!');
await run('danach',[a,e],c,1,null,'Richtig!');
await run('ganz hinten',[a,e],c,2,null,'Leider daneben');
await run('zwei gleiche, Mitte',[a,d,e],c,1,null,'Richtig!');
await run('Einspruch bei beidseitig richtig',[a,e],c,1,0,'Richtig!');
await run('Einspruch gegen falsch',[a,e],c,2,1,'Karte geht an B');
console.log(n,'Fälle,',bad,'Fehler');await b.close();process.exit(bad?1:0)})()
