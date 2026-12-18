'use strict';
const $=id=>document.getElementById(id);
const people=[
 {name:'Едік',x:26.15,y:6.88,
  good:['Перевів бабусю через дорогу','Купив олені пляшку азнаурі','Обійняв арура'],
  bad:['Не прийшов на репетицію','Загубив бас','Здав підстлювача Мікі на металолом']},
 {name:'Настя',x:50.20,y:6.96,
  good:['Вітала Мікі з днем народження','Їла шуші з Мікі','Організувала тур'],
  bad:['Поставила Мікі підніжку','Розілляла пиво','Не відповіла на важливе повідомлення']},
 {name:'Шері',x:75.78,y:7.7,
  good:['Подарувала Мікі дуаліпу','Працювала в Шушіляндії','Поливала кактуси'],
  bad:['Милася','Билася','Не ходила в школу']},
 {name:'Олена',x:18.93,y:34.52,
  good:['Зробила комусь комплімент','Задонатила на благодійний збір','Зробила гарний подарунок'],
  bad:['Залишила повідомлення прочитаним на 3 робочі дні','Запізнилася, хоча обіцяла прийти вчасно','Не їла шуші']},
 {name:'Арур',x:82.93,y:35.73,
  good:['Подарував слухачці барабанну паличку','Завжди вчасно приходив на репи','Обійняв едіка'],
  bad:['Був вредний','Не слухав маму','Не їв кашу']},
 {name:'Лізуха',x:18.65,y:63.2,
  good:['Подарувала Мікі носки','Гладила кота','Пила Мікоффе'],
  bad:['Не спала після 21:00','Не вчила фізику','Тратила всі свої гроші на тему']},
 {name:'Мейсі',x:45.7,y:66.75,
  good:['Їла мамин супчик','Співала практику','Написала хімію на 14 сторінок'],
  bad:['Слухала пісні з матюками','Пукала звуком рівень стресу','Насрала в під’їзді']},
 {name:'Аляска',x:79.62,y:65.7,
  good:['Створила фан-клуб','Любила фіфу','Намалювала фурі котеу'],
  bad:['Пила енергетики','Матюкалася','Грала на басу']}
];

const icons={
 arrow:'<path fill="currentColor" d="M8 2h2v2h2v2h2v1h2v2h-2v1h-2v2h-2v2H8v-2H6v-1h2v-1h2V9H1V7h9V6H8V5H6V4h2z"/>',
 home:'<path fill="currentColor" d="M7 1h2v2h2v2h2v2h2v2h-2v6H9v-5H7v5H3V9H1V7h2V5h2V3h2z"/>',
 music:'<path fill="currentColor" d="M5 3h4V2h4V1h2v11h-1v1h-4v-1H9V9h1V8h3V5H9v1H7v7H6v1H2v-1H1v-3h1V9h3z"/>',
 no:'<path fill="#5a1830" d="M1 3h4v2h2v2h2V5h2V3h4v4h-2v2h-2v1h2v2h2v3h-5v-2H6v2H1v-3h2v-2h2V8H3V6H1z"/><path fill="currentColor" d="M2 3h1V2h2v2h2v2h2V4h2V2h2v1h1v2h-2v2h-2v2h2v2h2v2h-1v1h-2v-2H9v-2H7v2H5v2H3v-1H2v-2h2V9h2V7H4V5H2z"/>',
 skull:'<path fill="currentColor" fill-rule="evenodd" d="M5 1h6v1h2v2h2v7h-3v4H4v-4H1V4h2V2h2zM4 6v3h3V6zm5 0v3h3V6zM6 13v2h1v-2zm3 0v2h1v-2z"/>',
 gift:'<path fill="#3c182d" d="M1 5h1V2h1V1h3v1h1v1h2V2h1V1h3v1h1v3h2v4h-1v7H1V9H0V5z"/><path fill="#f3a332" d="M3 2h3v1h1v1h2V3h1V2h3v3h-2V4h-1v2H6V4H5v1H3z"/><path fill="#ffdc68" d="M3 2h2v1H4v1H3zm8 0h2v1h-2z"/><path fill="#6ba6f9" d="M2 8h12v7H2z"/><path fill="#3350b1" d="M2 8h12v2H2zm10 2h2v5H2v-1h10z"/><path fill="#97edff" d="M1 6h14v2H1zm2 4h1v3H3z"/><path fill="#e8832b" d="M6 5h4v10H6z"/><path fill="#ffe582" d="M6 5h3v3H6zm1 4h2v6H7z"/>',
 save:'<path fill="currentColor" fill-rule="evenodd" d="M2 1h10v1h1v1h1v1h1v11H1V1zM4 2v5h7V2zM4 10v4h8v-4zM8 3h2v3H8z"/>',
 tick:'<path fill="currentColor" d="M1 8h3v2h2V8h2V6h2V4h2V2h3v4h-2v2h-2v2H9v2H7v2H4v-2H2v-2H1z"/>'
};
function icon(kind,el=document.createElement('i')){
  el.classList.add('icon');el.dataset.icon=kind;el.setAttribute('aria-hidden','true');
  el.innerHTML=icons[kind]?'<svg viewBox="0 0 16 16" shape-rendering="crispEdges">'+icons[kind]+'</svg>':'';
  return el
}
document.querySelectorAll('[data-icon]').forEach(el=>icon(el.dataset.icon,el));
function element(tag,cls='',label=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=label;return e
}
function avatar(id){
 const holder=element('span','avatar'),canvas=element('canvas');
 holder.setAttribute('aria-hidden','true');holder.append(canvas);
 Stage.mount(canvas,id,true);return holder
}
// Hand-lettered title, lit from above and capped in snow.
function titleArt(){
 const c=$('logo').getContext('2d');
 const letters={
  'М':['110000011','111000111','111101111','110111011','110010011','110000011','110000011','110000011','110000011'],
  'І':['1111','1111','0110','0110','0110','0110','0110','1111','1111'],
  'К':['1100011','1100011','1100110','1101100','1111000','1101100','1100110','1100011','1100011'],
  ':':['00','00','11','11','00','00','11','11','00']
 };
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 const pixels=[];
 let x=25;
 for(let letter of 'МІКІ:'){
   const grid=letters[letter];
   grid.forEach((row,y)=>[...row].forEach((v,i)=>{if(v==='1')pixels.push([x+i*5,7+5*y])}));
   x+=grid[0].length*5+(letter==='І'?7:8)
 }
 const offset=Math.round((216-x+8-25)/2);pixels.forEach(p=>p[0]+=offset);
 for(const [w,dy,col] of [[4,4,'#0c102c'],[4,0,'#0c102c'],[2,4,'#3151a2'],[2,1,'#7899f2'],[1,0,'#c7e4ff']]){
   for(let [x,y] of pixels)rect(x-w,y+dy-w,5+2*w,5+2*w,col)
 }
 for(let [x,y] of pixels)rect(x,y,5,5,y>41?'#b0d7ff':y>31?'#d9edff':'#fffbea');
 function cap(tx,ty,size){
   for(let i=0;i<size;i++){
     let h=2+Math.round(1.6*Math.sin(i/3)+1.2*Math.sin(i/5));
     let melt=(i===4||i===size-6)?4:i%7===2?2:0;
     rect(tx+i,ty-h,1,h+3+melt,'#a2bbec');
     rect(tx+i,ty-h-1,1,h+2+melt,'#fffef6')
   }
 }
 cap(24+offset,7,17);cap(56+offset,7,15);cap(77+offset,7,22);
 cap(105+offset,7,12);cap(127+offset,7,14);cap(147+offset,7,22);
 function star(x,y,r){
   for(let j=-r;j<=r;j++){
     let w=Math.floor(r/(Math.abs(j)*2+1));
     rect(x-w,y+j,w*2+1,1,'#ffc844')
   }
   rect(x-1,y-2,3,5,'#fffed4');rect(x-2,y-1,5,3,'#fffed4')
 }
 star(11,32,8);star(204,24,7);star(16,18,3);star(200,43,3);
 const small={
   Р:[30,17,17,30,16,16,16],І:[7,2,2,2,2,2,7],З:[30,1,1,14,1,1,30],
   Д:[30,18,18,18,18,34,127,65],В:[30,17,17,30,17,17,30],
   Я:[15,17,17,15,5,9,17],Н:[17,17,17,31,17,17,17],
   А:[14,17,17,31,17,17,17],Ч:[17,17,17,15,1,1,1]
 };
 const word=[];let pos=0;
 for(const l of 'РІЗДВЯНА НІЧ'){
   if(l===' '){pos+=8;continue}
   const rows=small[l],width=Math.max(...rows).toString(2).length;
   rows.forEach((value,row)=>{
     for(let i=0;i<width;i++)if(value&(1<<(width-1-i)))word.push([pos+i*3,62+row*3])
   });
   pos+=width*3+4
 }
 const left=Math.round((216-pos+3)/2);
 for(let [edge,off,color] of [[2,3,'#0c102c'],[2,0,'#0c102c'],[0,3,'#92312b'],[0,2,'#cd632c']]){
   for(let [x,y] of word)rect(left+x-edge,y-edge+off,4+2*edge,3+2*edge,color)
 }
 for(let [x,y] of word)rect(left+x,y,4,3,['#fff9c7','#ffef9e','#ffe482','#ffd666','#ffc24c','#ffbe44','#ffaf3c','#ffab3d'][(y-62)/3])
}
titleArt();
const key='santamiki.v2.progress',buttons=[],audio=$('music');
let decisions={},current=null,scene='intro',toastTimer,storageOK=true,musicWanted=false,musicToken=0;
try{
 const saved=JSON.parse(localStorage.getItem(key)||'{}');
 for(const {name} of people)if(typeof saved?.decisions?.[name]==='boolean')decisions[name]=saved.decisions[name];
 musicWanted=saved?.music===true
}catch{
 try{localStorage.getItem(key)}catch{storageOK=false;$('saveNote').textContent='Збереження недоступне.'}
}
function save(){
 try{localStorage.setItem(key,JSON.stringify({decisions,music:musicWanted}))}
 catch{storageOK=false}
 if(!storageOK)$('saveNote').textContent='Збереження недоступне. Прогрес діє до закриття сторінки.'
}
const count=()=>Object.keys(decisions).length;
const visited=name=>Object.hasOwn(decisions,name);
function message(text,symbol){
 clearTimeout(toastTimer);
 $('toast').replaceChildren(icon(symbol),document.createTextNode(text));
 $('toast').hidden=false;
 toastTimer=setTimeout(()=>$('toast').hidden=true,1950)
}
function go(next,focus){
 scene=next;document.body.dataset.scene=next;
 for(const id of ['intro','map','resident','results'])$(id).hidden=id!==next;
 $('homeBtn').hidden=next==='intro';
 for(const {house,roster} of buttons){house.classList.remove('lit','arrival');roster.classList.remove('lit')}
 $('brandName').textContent=next==='intro'?'Різдвяна історія':'Мікі: Різдвяна ніч';
 $('toast').hidden=true;
 Stage.enter();
 window.scrollTo(0,0);
 if(focus)requestAnimationFrame(()=>{if(next===scene)$(focus).focus({preventScroll:true})})
}
function update(){
 const n=count();
 $('progressText').textContent=n+' з '+people.length+' відвідано';
 $('progress').setAttribute('aria-valuenow',n);
 $('resultsBtn').hidden=n!==people.length;
 const title=!n?'Почати гру':n===people.length?'Повернутися до гри':'Продовжити гру';
 $('startBtn').querySelector('span').textContent=title;
 $('startBtn').title=n?title:'ПОЧАТИ';
 $('newBtn').hidden=!n;
 people.forEach(({name},i)=>{
   const done=visited(name),gift=decisions[name],status=done?(gift?'yes':'no'):'';
   const label=done?(gift?'🎁 Подарунок':'Без подарунка'):'Не відвідано';
   const {house,roster}=buttons[i];
   $('progress').children[i].classList.toggle('filled',i<n);
   for(const button of [house,roster]){
     button.setAttribute('aria-label',name+': '+label);
     button.title=name+': '+label;
     button.dataset.status=status;
     icon(done?(gift?'gift':'tick'):'empty',button.querySelector('i'))
   }
 })
}
function showMap(){current=null;update();go('map','mapTitle')}
function showIntro(){current=null;update();go('intro','startBtn')}
function openPerson(i){
 current=i;
 const p=people[i];
 $('residentName').textContent=p.name;
 const status=$('residentStatus');
 status.textContent=visited(p.name)?(decisions[p.name]?'Подарунок залишено':'Без подарунка'):'Ще не відвідано';
 if(decisions[p.name])status.prepend(icon('gift'));
 $('portrait').setAttribute('aria-label','Досьє: '+p.name);
 Stage.mount($('portrait'),i);
 for(let type of ['good','bad'])$(type).replaceChildren(...p[type].map(text=>{
   const li=element('li');li.append(icon(type==='good'?'star':'no'),element('span','',text));return li
 }));
 go('resident','residentName')
}
function choose(gift){
 if(scene!=='resident'||current===null)return;
 const name=people[current].name,marker=buttons[current].house;
 decisions[name]=gift;save();
 if(count()===people.length){update();showResults()}
 else{showMap();marker.classList.add('arrival')}
 message(gift?'Подарунок для '+name+'!':'Рішення для '+name+' збережено.',gift?'gift':'tick')
}
function showResults(){
 if(count()!==people.length)return showMap();
 const total=people.filter(p=>decisions[p.name]).length;
 $('giftCount').textContent=total;$('denyCount').textContent=people.length-total;
 $('allCount').textContent=count()+'/'+people.length;
 $('resultList').replaceChildren(...people.map((p,i)=>{
   const yes=decisions[p.name],li=element('li',yes?'yes':'no');
   const name=element('div','result-name',p.name);
   const desc=element('small','',yes?'З подарунком':'Без подарунка');
   const b=element('button','btn small','Змінити');
   b.setAttribute('aria-label','Змінити рішення: '+p.name);
   b.onclick=()=>openPerson(i);
   name.append(desc);li.append(avatar(i),name,b);return li
 }));
 current=null;go('results','resultHeading')
}
people.forEach(({name,x,y},i)=>{
 const house=element('button','house'),roster=element('button','person');
 house.style.setProperty('--x',x+'%');house.style.setProperty('--y',y+'%');
 let plate=element('span','plate',name);plate.prepend(icon('empty'));house.append(plate);
 roster.append(avatar(i),element('span','',name),icon('empty'));
 for(const b of [house,roster]){
   b.onclick=()=>openPerson(i);
   for(let e of ['pointerenter','focus'])b.addEventListener(e,()=>{house.classList.add('lit');roster.classList.add('lit')});
   for(let e of ['pointerleave','blur','click'])b.addEventListener(e,()=>{house.classList.remove('lit');roster.classList.remove('lit')})
 }
 $('mapArt').append(house);$('roster').append(roster);$('progress').append(element('i'));
 buttons.push({house,roster})
});
[[28.7,23],[21.9,21],[48,18.6],[52.6,22.3],[75,22.6],[19.9,48.5],[78.9,51],[19,77],[48.6,82],[76.2,82],[40.6,21.3],[31.9,47.9],[61.9,52.4],[69,82],[50,34.2],[48,44],[52,42],[50.1,48]].forEach(([x,y],i)=>{
 const light=element('i');light.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.67+'s';
 $('lights').append(light)
});
audio.volume=.45;
function musicUI(){
 const on=!audio.paused&&!audio.ended;
 const caption=on?'Музика: увімк.':'Музика: вимк.';
 $('musicBtn').querySelector('span').textContent=caption;
 $('musicBtn').title=caption;$('musicBtn').setAttribute('aria-label',caption);
 $('musicBtn').setAttribute('aria-pressed',String(on))
}
async function playMusic(){
 const token=++musicToken;musicWanted=true;
 try{
   await audio.play();
   if(token===musicToken)save()
 }catch{
   if(token!==musicToken)return;
   musicWanted=false;save();message('Музика недоступна. Можна продовжувати без неї.','music')
 }finally{musicUI()}
}
$('musicBtn').onclick=()=>{
 if(!audio.paused){
   ++musicToken;musicWanted=false;audio.pause();save();musicUI()
 }else playMusic()
};
for(let event of ['play','pause'])audio.addEventListener(event,musicUI);
$('startBtn').onclick=()=>{showMap();if(musicWanted&&audio.paused)playMusic()};
$('homeBtn').onclick=$('mapBack').onclick=showIntro;
$('backBtn').onclick=$('resultBack').onclick=showMap;
$('resultsBtn').onclick=showResults;
for(let [id,state] of [['startBtn','gift'],['giftBtn','gift'],['denyBtn','no']]){
 const b=$(id);
 for(let ev of ['pointerenter','focus'])b.addEventListener(ev,()=>Stage.pose(state));
 for(let ev of ['pointerleave','blur'])b.addEventListener(ev,()=>Stage.pose('idle'))
}
$('giftBtn').onclick=()=>choose(true);$('denyBtn').onclick=()=>choose(false);
$('newBtn').onclick=$('restartBtn').onclick=()=>$('resetDialog').showModal();
$('cancelReset').onclick=()=>$('resetDialog').close();
$('confirmReset').onclick=()=>{
 $('resetDialog').close();decisions={};save();showMap();message('Нова різдвяна ніч!','star')
};
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||$('resetDialog').open)return;
 if(scene==='resident'&&['1','2'].includes(e.key)){e.preventDefault();choose(e.key==='1')}
 else if(e.key==='Escape'){
   if(scene==='resident'||scene==='results')showMap();
   else if(scene==='map')showIntro()
 }
});
Stage.mount($('hero'),'miki');Stage.mount($('santa'),'miki');
update();musicUI();

// Snow depth layers share one low-resolution canvas.
(()=>{
 const canvas=$('flakes'),c=canvas.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)');
 const snow=Array.from({length:180},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
 let last=0;
 function size(){canvas.width=Math.ceil(innerWidth/2);canvas.height=Math.ceil(innerHeight/2)}
 function frame(now){
   if(still.matches){c.clearRect(0,0,canvas.width,canvas.height);return}
   if(now-last>32&&scene!=='resident'){
     last=now;let time=now/1000,w=canvas.width,h=canvas.height;
     c.clearRect(0,0,w,h);c.fillStyle='#f9fdff';
     for(let i=0;i<Math.min(180,w*.32);i++){
       const [x0,y0,z,offset]=snow[i];
       const y=(y0*h+time*(7+z*16))%(h+6)-3;
       const x=(x0*w+time*5+Math.sin(time*.75+offset)*7+w)%(w+4)-2;
       const a=z>.93?2:1;
       c.globalAlpha=.16+z*.55+.12*Math.sin(time*1.6+offset);
       c.fillRect(Math.floor(x),Math.floor(y),a,a);
       if(z>.97){c.globalAlpha=.35;c.fillRect(Math.floor(x)-1,Math.floor(y),4,1);c.fillRect(Math.floor(x),Math.floor(y)-1,1,4)}
     }
   }
   requestAnimationFrame(frame)
 }
 size();addEventListener('resize',size);still.addEventListener('change',()=>{if(!still.matches)requestAnimationFrame(frame)});requestAnimationFrame(frame)
})();
