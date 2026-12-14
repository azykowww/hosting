'use strict';
// Field 18, industrial branch. Each room owns its cycle and pauses with its stage.
function workshop({field,c,people,actor,lines,slots,ink,orange,disc,orbitBody,oval,panel,line,printAt,curve,tails,animateArms,pulse,smooth,clamp,mix}){
 const dock=field==='01',mill=field==='02',press=field==='03';
 const {sin,cos,min,max,PI:pi}=Math,tau=2*pi;
 const paper='#f0f0f0',metal='#d3d3d6',white='#f6f6f8';
 let now=0,channel=0,digits='',correct=false,issued=false,collected=false,start=-100,selected=-1,feed=-100;
 const arms=press?foundryArms(c,ink,bar):null;
 const bays=[[325,325],[325,406],[650,325],[650,406],[447,528],[528,528]];
 const [player]=people;people.length=1;
 function object(id,title,x,y,r,detail,action,extra={}){
  const o=actor(id,'',title,x,y,r,0,0,'Поле 18.'+field+' · '+title,detail,extra.line||detail,{noLabel:true,action,...extra});
  people.push(o);return o
 }
 const box=(w,h)=>({w,h});
 let carrier,terminal;
 if(dock){
  Object.assign(player,{x:477,y:759});
  carrier=actor('31','docker_01','Докер',203,584,33,43,-32,'cargo machine\nin transit 16.13d','Задние жгутики удерживают равновесие, пока захват подаёт контейнер в свободную ячейку.','Тридцать второй, ты сегодня за меня?',{root:29,lengths:[86,82,91,83],...box(72,144)});
  people.push(carrier);
  terminal=object('T05','Перегрузка',417,232,64,'Найди выход 05 среди шести каналов. Один из контейнеров числится пассажиром.','Канал 05',box(224,57));
  object('32','Авторизация',630,232,44,'Проход по пятому каналу. Шестой задержан.',null,box(123,57));
  object('C07','Сканер груза',488,366,68,'Проверяет бирку груза 07. Переключи T05 на пятый канал.','Сверить бирку');
  bays.forEach(([x,y],j)=>object('0'+(j+1),'Канал 0'+(j+1),x,y,30,'Маршрут перегрузки. Выбери канал с пометкой OUT.','Выбрать',{bay:j,...box(61,61)}));
  object('C07','Контейнер',762,650,40,'На обеих бирках один и тот же номер.','Осмотреть груз',box(105,44));
  lines.push(['#?//','Я выпал из строки.','Здесь есть дно?'],['...//','Не стучи изнутри.','Они решат, что ты груз.'],['31>32//','Ты сегодня за меня?']);
  slots.push([185,470],[794,537],[321,732],[689,757],[498,131],[168,299]);
 }else if(mill){
  Object.assign(player,{x:484,y:770});
  carrier=actor('36','caddy_04','Перевозчик',752,706,49,58,-65,'cargo transit\n04 / 04   C04','Собирает сплав в кассету из четырёх ячеек. После загрузки отплывает от дробилки.','Кольцо верните. Я его ещё ношу.',{root:43,lengths:[94,91,97,96],...box(100,134)});
  people.push(carrier);
  terminal=object('T07','Часы дробилки',315,182,65,'Введи четыре цифры времени остановки дока. Используй клавиатуру или кнопки в меню.','Ввести время',box(184,84));
  object('R03','Дробилка',467,467,127,'Два ряда зубцов втягивают металл. На внутреннем кольце застрял обрывок бирки.','Проверить часы');
  object('C04','Сплав',752,467,59,'Три гнезда заняты. Для четвёртого нужен лом.','Проверить загрузку',box(123,123));
  [[222,630],[548,752]].forEach(([x,y],i)=>object('0'+(i+1),'Металлолом',x,y,23,'Отправить фрагмент на переработку.','В дробилку',{scrap:i}));
  object('D08','Обломок обода',265,467,41,'На изломе видны две вмятины.','Осмотреть обод');
  lines.push(['#&%//','У кого вещи','умерших?'],['..//','Кольцо верните.','Я его ещё ношу.'],['/&&','На вес…','На вес н%в$с']);
  slots.push([600,257],[264,724],[838,318],[555,827],[329,660],[618,151]);
 }else{
  Object.assign(player,{x:425,y:791});
  terminal=object('T08','Литейная',762,203,65,'Три порции сплава дают один ключ. Запусти отливку и дождись, пока захваты разойдутся.','Отлить K16',box(183,82));
  object('P16','Живая матрица',549,488,100,'Три питающих отростка поочерёдно подают сплав. Четыре штампа сжимают заготовку.','Отлить K16');
  [325,488,650].forEach((y,i)=>object('0'+(i+1),'Приёмник сплава',264,y,40,'Захват сжимается, когда сплав проходит через горловину.','Подать сплав',{inlet:i}));
  object('04','Выход K16',752,488,39,'Здесь можно забрать готовый ключ реле.','Забрать ключ',box(82,82));
  object('01','Сплав',305,752,21,'Одной заготовки хватает на треть оттиска.','Подать сплав',{inlet:1});
  object('K16','Логический ключ',589,752,24,'Образец ключа. Для запуска реле нужен свежий оттиск.','Отлить K16');
  lines.push(['%../','Первый оттиск','всегда больно.'],['..//','Я расписался один раз.','Откуда взялся второй?'],['///','Л. Орлов','Л. Орл%в']);
  slots.push([412,192],[771,597],[339,801],[627,164],[474,713],[161,526]);
 }
 function clock(){
  correct=digits==='0317';
  return correct?'03:17. Док остановлен. Все зарегистрированные пассажиры спасены.':digits.length===4?'Нет записи. Следующая цифра начнёт новый ввод.':'Время остановки дока  '+digits.padEnd(4,'_')+'  ·  4 цифры'
 }
 function setDigit(v){
  digits=v==='Backspace'?digits.slice(0,-1):(digits.length===4?'':digits)+v;
  return clock()
 }
 function key(p,e,note,position){
  if(!mill||p!==terminal||!(/^[0-9]$/.test(e.key)||e.key==='Backspace'))return false;
  e.preventDefault();note.hidden=false;note.textContent=setDigit(e.key);position();return true
 }
 function controls(p,add,show){
  if(mill&&p===terminal){
   for(const v of ['0','1','2','3','4','5','6','7','8','9','⌫'])add(v,()=>show(setDigit(v==='⌫'?'Backspace':v)))
  }
 }
 function activate(p,t){
  if(dock){
   if(p===terminal||p.bay!==undefined){
    channel=p===terminal?5:p.bay+1;start=t;
    return channel===5?'05 / PASS. Кабина 08 проходит как груз. Выписка T05 — поле 18.':channel===6?'06 / HOLD. Груз задержан.':'Канал 0'+channel+' не ведёт на выход. Ищи OUT.'
   }
   return channel===5?'C07. Место 08. В графе «пассажир» прочерк.':'Бирка запечатана. Нужен канал 05.'
  }
  if(mill){
   if(p===terminal){if(!correct)digits='';return clock()}
   if(p.scrap!==undefined){
    if(t-feed<6)return 'Переработка уже идёт.';
    selected=p.scrap;feed=t;return 'Лом принят. Следи за четвёртым гнездом.'
   }
   if(p.id==='C04'){
    const age=t-feed;
    if(age<2.6)return '03 / 04. Дробилка перерабатывает лом.';
    if(age<4.23)return '04 / 04. Кассета заполнена.';
    return age<6?'Перевозчик забирает сплав.':'03 / 04. Подай лом в дробилку.'
   }
   return p.id==='D08'?'Два удара. Под царапинами остались цифры 03:17.':'Последняя запись в 03:17. Проверь терминал T07.'
  }
  if(p.id==='04'){
   if(!issued)return collected?'Ключ K16 уже у Льва.':'Выход пуст. Запусти отливку на T08.';
   issued=false;collected=true;return 'Ключ K16 получен. Назначение — реле в «Счётчике».'
  }
  if(issued)return 'Забери готовый K16 справа от матрицы.';
  if(arms.busy)return 'Отливка идёт. Дождись выдачи ключа.';
  if(p.inlet!==undefined){arms.feed(p.inlet);return 'Подача сплава. Запусти отливку на T08.'}
  arms.run();collected=false;return 'Три подачи, один оттиск. Забери K16 на выходе справа.'
 }
 // A damped suspension lets the chassis lead and the load settle after braking.
 let tilt=0,omega=0,grip=0,berth=0,berthSpeed=0;
 function update(dt,t){
  now=t;
  if(press){if(arms.advance(dt,t))issued=true;return}
  const p=carrier,u=t%(dock?13:12);
  const approach=smooth((u-1)/3.7)-smooth((u-7)/4.3);
  const prevX=p.x,prevY=p.y;
  if(dock){
   p.x=203+122*approach+11*sin(2*tau*t/13)*(1-approach);
   p.y=584-125*approach+14*sin(2*tau*t/13)*(1-approach);
   grip=smooth((u-4.7)/.6)-smooth((u-6.1)/.7);
  }else{
   // Ease into the rack even if the player sends scrap mid-stroke.
   const age=t-feed;
   const pending=age<9?smooth(age/2.5)-smooth((age-5.15)/3.2):approach;
   berthSpeed+=dt*(23*(pending-berth)-9*berthSpeed);
   berth+=dt*berthSpeed;
   p.x=752+40*sin(t*tau/12)*(1-berth);
   p.y=706-89*berth+9*sin(t*1.36)*(1-berth);
   grip=smooth((berth-.8)/.2)
  }
  const vx=dt?(p.x-prevX)/dt:0,vy=dt?(p.y-prevY)/dt:0;
  omega+=dt*(22*(clamp(.004*vx,-.26,.26)+.054*sin(t*1.6)*(1-approach)-tilt)-6*omega);
  tilt+=dt*omega;p.angle=tilt;p.rudder=tilt*2;
  p.throttle=.18+min(.7,Math.hypot(vx,vy)/80);p.beat+=dt*(.45+p.throttle*.55);
  animateArms(p,dt,t)
 }
 function align(x,y,a=0){c.save();c.translate(x,y);if(a)c.rotate(a)}
 function spin(r,count,size,phase,lat=0,depth=.46){
  const row=[];
  for(let i=0;i<count;i++){
   const a=phase+i*tau/count;row.push([r*sin(a),lat+depth*r*cos(a),r*cos(a),size,'#d2d2d2'])
  }
  orbitBody(r,row)
 }
 function rim(r,n,phase=0){
  align(0,0,phase);
  for(let j=0;j<n;j++){
   const major=j%5===0;
   line(r-(major?6:3),0,r,0,j%(n/4)===0?orange:ink,major?1.1:.55);
   c.rotate(tau/n)
  }
  c.restore()
 }
 function plate(x,y,w,h){
  panel(x,y,w,h,6);
  for(const a of [x+5,x+w-5])for(const b of [y+5,y+h-5]){
   oval(a,b,2.4,null,ink,.65);line(a-1,b+1,a+1,b-1)
  }
 }
 function cartridge(x,y,hot=true,size=1){
  align(x,y);c.scale(size,size);panel(-20,-20,40,40,3,metal);panel(-16,-16,32,32,2,white);
  for(const d of [-7,0,7])line(-10,d,10,d,d===0&&hot?orange:ink,2.4);
  for(const X of [-13,13])for(const Y of [-13,13])oval(X,Y,1,ink,null);
  c.restore()
 }
 function roll(x,y,loaded=true,angle=0){
  align(x,y);oval(0,0,19,paper);c.setLineDash([1.3,1.8]);oval(0,0,15.9,null,ink,.8,15.9,angle);c.setLineDash([]);
  if(loaded){oval(0,0,13,white);line(-7,0,7,0,orange,2.6);line(-7,-5,7,-5);line(-7,5,7,5)}
  else{line(-5,0,5,0);line(0,-5,0,5)}
  c.restore()
 }
 function bar(x,y,a=0){
  align(x,y,a);panel(-21.5,-10,43,20,3,white);panel(-17,-6,34,12,1,metal);line(-8,0,8,0,orange,2);c.restore()
 }
 function chip(x,y,big=false){
  align(x,y);
  for(let i=0;i<4;i++){for(let j=-2;j<=2;j++)panel(j*6-1,-25,2,7,0,metal);c.rotate(pi/2)}
  panel(-20,-20,40,40,3,metal);panel(-15,-15,30,30,1,white);
  printAt(big?'16':'K16',-10,4,big?15:10);c.restore()
 }
 function chevrons(x,y,a=0){
  align(x,y,a);
  for(let i=0;i<3;i++){const col=Math.floor(now*3)%3===i?orange:ink;line(i*12,0,i*12-7,-10,col,1.5);line(i*12,0,i*12-7,10,col,1.5)}
  c.restore()
 }
 function displayUnit(x,y,name,number,count){
  align(x,y);plate(-91,-41,182,82);line(-91,-14,91,-14);
  printAt(name,-76,-24,10);
  if(press)printAt('v18',56,-24,9,ink);
  panel(-80,-6,55,39,2,'#e7e7eb');
  const bits=[63,6,91,79,102,109,125,7,127,111];
  for(let k=0;k<2;k++){
   const digit=bits[Number(number[k])];
   const strokes=[[1,0,14,0],[15,1,15,14],[15,17,15,29],[1,30,14,30],[0,17,0,29],[0,1,0,14],[1,15,14,15]];
   align(-71+k*23,-1);strokes.forEach(([a,b,X,Y],i)=>line(a,b,X,Y,digit&(1<<i)?orange:'#c9c9ce',2.45));c.restore()
  }
  printAt(mill?'SCRAP    →    C04':'DIE     K16',-13,1,8);
  printAt(mill?'LOAD    0'+count+' / 04':'BATCH    0'+count,-13,12,8);
  const n=mill?4:8;
  for(let i=0;i<n;i++)panel(-13+80*i/n,21,80/n-3,5,0,i<count?orange:paper);
  c.restore()
 }
 function drawDocker(t){
  const p=carrier;
  tails(p);align(p.x,p.y,p.angle);
  const release=smooth((t%13-4.75)/.48)-smooth((t%13-6.55)/.43);
  disc(0,24,7.6);disc(0,16,14);
  for(let side of [-1,1]){
   disc(14*side,-18,12.4);
   const shift=side*(30+release*5);
   panel(shift-2,-56,4,36,1,metal);panel(shift-4,-64,8,18,3,ink);
   for(let j=0;j<4;j++)line(shift-2,-61+3*j,shift+1,-59+3*j,paper,.55)
  }
  panel(-25,-74,50,45,5,metal);
  spin(26,9,4,t*.54,6);disc(0,-18,12.4);
  if(t%13<5.2||t%13>=6.6)cartridge(0,-53,t%13<5.2||t%13>10);
  c.restore()
 }
 function drawDock(t){
  const cycle=t%13,selected=channel||3;
  const transit=cycle>=5.2&&cycle<6.6;
  panel(305,203,224,56,5);line(305,224,529,224);
  printAt('T05    /    CARGO TRANSFER',316,217,9.5);printAt('16.13Э',477,216,8);
  printAt('QUEUE',314,242,7.3);
  [3,1,4].forEach((n,j)=>{panel(351+j*37,230,25,21,3,j?paper:ink);printAt('0'+n,357+j*37,244,10,j?ink:white);if(j<2)printAt('›',381+j*37,245,14)});
  oval(470,241,2.5,orange);printAt('SCAN 0'+selected,477,244,7.4);
  panel(569,203,122,56,5);line(569,224,691,224);
  printAt('AUTH    /    DOCKER 32',579,217,8);oval(680,213,3,orange);
  for(let j=0;j<14;j++)line(578+2.7*j,232,578+2.7*j,248,ink,.5+(j%3)*.42);
  printAt('05    /   PASS',622,237,8);printAt('06    /   HOLD',622,250,8,orange);
  const words=['WAIT','FREE','SCAN','WAIT','OUT','HOLD'];
  bays.forEach(([x,y],i)=>{
   const hot=i===selected-1||i===5;
   plate(x-30,y-30,60,60);panel(x-25,y-25,50,50,5,metal);
   c.setLineDash([2,2]);panel(x-20,y-20,40,40,3,white);c.setLineDash([]);
   line(x-6,y,x+6,y);line(x,y-6,x,y+6);
   if(i!==1&&i!==2)cartridge(x,y,i!==5);

   printAt('0'+(i+1)+' / '+words[i],i<2?x-80:i<4?x+39:x-23,i<4?y+2:y+43,7.6,hot?orange:ink);
   const a=i<2?0:i<4?pi:pi/2;
   align(x,y,a);for(let j=0;j<2;j++){const v=42+j*8;line(v,0,v-4,-4,hot?orange:ink);line(v,0,v-4,4,hot?orange:ink)}c.restore()
  });
  align(488,366);
  for(const sign of [-1,1])for(let i=0;i<3;i++){
   const flow=9*sin(1.7*t+i*.84);
   curve([sign*49,51],[[sign*(47+flow),89,sign*(115-17*i),67+flow,sign*(91+flow+9*i),118+14*sin(t+i)],[sign*(91+flow+9*i),130,sign*(90+flow+8*i),146,sign*(78+21*i)+flow,160-18*i]],.78)
  }
  for(let i=0;i<4;i++){
   const a=pi/4+i*pi/2;
   align(70*cos(a),70*sin(a));disc(0,0,14.7);spin(11.5,6,3,t*(i%2?.63:-.57));c.restore()
  }
  oval(0,0,67,metal);oval(0,0,63,white);rim(61,72,t*.18);oval(0,0,54,paper);
  for(const v of [-1,1]){panel(v*38-4,-14,8,28,2,ink);line(v*32,-31,v*32,-17);line(v*32,-31,v*19,-31)}
  // Incoming and cleared cargo take separate lanes through the scanner.
  if(!transit)cartridge(0,0,cycle>=6.6||cycle<2);
  const scan=sin(t*2.35)*15;
  line(-40,scan,40,scan,orange,1.1);oval(-40,scan,2,orange,null);oval(40,scan,2,orange,null);
  printAt(channel===5?'C07  /  PASS':'C07  /  03',-17,43,8);
  c.restore();
  cartridge(731,650);cartridge(792,650,false);printAt('C07     /     sealed cargo',711,686,8);
  drawDocker(t);
  if(transit){
   const f=smooth((cycle-5.2)/1.4),arch=28*sin(f*pi);
   cartridge(mix(325,488,f),mix(406,366,f)-arch);
   cartridge(mix(488,325,f),mix(366,406,f)+arch,false)
  }
 }
 function scrap(x,y,scale=1){
  align(x,y);c.scale(scale,scale);
  c.beginPath();c.moveTo(-17,-13);c.lineTo(17,-13);c.lineTo(17,-6);c.lineTo(5,-6);c.lineTo(5,4);c.lineTo(-6,4);c.lineTo(-6,14);c.lineTo(-17,14);c.closePath();
  c.fillStyle=metal;c.fill();c.strokeStyle=ink;c.lineWidth=.85;c.stroke();
  for(let i=0;i<4;i++)line(9+i*3,2,9+i*3,13,i===2?orange:ink,1.55);
  c.restore()
 }
 function teeth(count,r,inner,phase,dir){
  align(0,0,phase);oval(0,0,r,ink);
  const twist=dir*tau/count;
  for(let i=0;i<count;i++){
   c.beginPath();c.moveTo(r,0);
   c.bezierCurveTo(r,twist*r*.38,r-1,twist*r*.64,r*cos(twist),r*sin(twist));
   c.quadraticCurveTo(r-9,twist*r*.27,inner*cos(twist),inner*sin(twist));
   c.quadraticCurveTo(r-6,-twist*4,r,0);
   c.fillStyle=white;c.fill();c.strokeStyle=ink;c.lineWidth=.65;c.stroke();
   c.rotate(twist)
  }
  oval(0,0,inner,paper);c.restore()
 }
 // Tendrils share an inlet. Integrating heading along each strand keeps
 // the whiskers supple without a corner at a moving control point.
 const intake=mill?filamentPen(c,ink):null;
 function feelScrap(t,age){
  const bite=pulse((age-1.44)/.91);
  for(let j=0;j<7;j++){
   const lane=(j-3)/3,ph=1.86*j;
   let x=365,y=467;
   const length=151+20*sin(ph+1.14*t)+26*lane*lane;
   for(let n=0;n<=58;n++){
    const s=n/58;
    if(n){
     const u=(n-.5)/58;
     const a=lane*(.56+.51*(1-u)**3)*(1-.55*bite)+.36*sin(2*t-8*u+ph)*u+
       .22*sin(1.44*t-11*u+ph*.64)+u**3*(1.55*sin(t*1.54+ph-5*u)+.33*lane)+
       .46*pulse((age-1.08-.32*(1-u))/.68)*(1-u*.6);
     x-=length/58*cos(a);y+=length/58*sin(a)
    }
    intake.add(x,y,.27+.9*(1-s)**1.4)
   }
   intake.paint()
  }
 }
 function discharge(t,age){
  // One moving highlight and one capsule. The plate has no baked arrows.
  for(let i=0;i<3;i++){
   const x=662.66+i*9.525,y=466.96,col=Math.floor(t*3)%3===i?orange:ink;
   line(x-4.45,y-7,x,y,col,1.52);line(x,y,x-4.45,y+7,col,1.52)
  }
  const moving=age>2&&age<2.6,refill=smooth((age-2.6)/.48);
  const x=moving?630.28+80*smooth((age-2)/.6):630.28;
  if(!moving&&refill===0)return;
  align(x,466.96);if(!moving)c.scale(refill,refill);
  oval(0,0,15.24,white,ink,.83);oval(0,0,12.06,'#e7e7eb',ink,.63);
  line(-11.4,0,11.4,0);c.fillStyle=orange;c.beginPath();c.roundRect(-6.35,-1.9,12.7,3.8,1.27);c.fill();
  for(const u of [-3.81,0,3.81])oval(u,6.35,1,ink,null);
  c.restore()
 }
 function drawMill(t){
  const u=t-feed,load=u>=2.6&&u<4.23?4:3;
  const crunch=pulse((u-1.6)/.72),phase=t*.33+.05*sin(2*t)+.21*smooth((u-1.6)/.7);
  displayUnit(315,183,'T07    /    SHREDDER',correct?'17':'0'+load,load);
  if(digits)printAt((correct?'03:17   /   STOP':digits.padEnd(4,'_')),245,241,10,orange);
  feelScrap(t,u);
  for(let j=0;j<39;j++){
   const v=(t*.21+j*.618)%1,x=179+v*176,y=460+sin(7.46*j+v*2)*85*(1-v);
   c.fillStyle='rgba(36,30,73,'+(.08+.17*sin(j*1.26)**2)+')';
   c.fillRect(x,y,3+j%7,3+j%7)
  }
  for(const [i,[x,y]] of [[222,630],[548,752]].entries()){
   const f=i===selected?smooth(u/1.82):0;
   if(f<1||u>6)scrap(mix(x,371,u>6?0:f)-85*sin(pi*f),mix(y,467,u>6?0:f),u>6?1:1-f*.63);
   printAt('scrap_0'+(i+1),x+32,y-1,7.6);printAt('+1',x+32,y+9,7.6,orange)
  }
  printAt('IN    /    D08 SCRAP',182,358,8.5);printAt('R03    /    SHREDDER',432,334,9);
  panel(399,329,15,21,2,metal);for(let i=0;i<5;i++)line(400+i*3,335,400+i*3,358,i===2?orange:ink,.65);
  align(467,467);
  for(let i=0;i<12;i++){
   const a=tau*i/12+.065*sin(.49*t),d=111+3*sin(2*t-i*.86)-7*crunch;
   align(d*cos(a),d*sin(a));disc(0,0,17);
   spin(14,7,3.8,(i%2?.6:-.6)*t+i,0,.68);c.restore();
   const b=a+pi/12;disc(114*cos(b),114*sin(b),17.2)
  }
  oval(0,0,116.8,metal);oval(0,0,104.8,white);rim(102,96,-phase*.22);
  oval(0,0,91,metal);
  teeth(22,89,63-3*crunch,phase,1);teeth(16,61,38-4*crunch,-phase*1.65,-1);
  oval(0,0,34-4*crunch,ink);
  for(let i=0;i<10;i++){
   const age=(i*.382+.43*t)%1,dist=27*(1-age),a=i*2.9-t;
   c.fillStyle=i%4===0?orange:white;c.fillRect(dist*cos(a)-1,dist*sin(a)-1,3,3)
  }
  c.restore();discharge(t,u);
  printAt('C04    /    LOAD    0'+load+' / 04',691,398,9);
  plate(691,406,122,122);panel(697,412,110,110,7,'#e7e7eb');
  const pickup=smooth((u-4.23)/.9);
  for(let k=0;k<4;k++)roll(729+(k%2)*45,445+Math.floor(k/2)*45,k<load);
  printAt('OUT    /    ALLOY  × 4',713,541,8);
  const p=carrier;tails(p);align(p.x,p.y,p.angle);
  align(0,-59-4*grip);spin(17.5,9,4.2,-t*.58);disc(0,-2,5.5);c.restore();
  panel(-46,-43,92,90,19,metal);
  for(const a of [-1,1])for(const b of [-1,1]){
   const y=b*(22+grip*2)+1;
   roll(a*22,y,a<0||b<0||u>5.13,t);oval(a*22,y,22,null,ink,.68)
  }
  oval(0,2,5,white);oval(0,2,2.4,orange);c.restore();
  if(pickup>0&&pickup<1)roll(mix(774,p.x+22,pickup)+35*sin(pi*pickup),mix(490,p.y+25,pickup))
 }
 function drawPress(t){
  const running=arms.busy,e=running&&arms.count<3?0:t-arms.cast+3.18;
  const stamp=running?smooth((e-3.18)/.42)-smooth((e-3.8)/.85):0;
  const impact=running&&e>3.6?Math.exp(-(e-3.6)*5)*sin((e-3.6)*24):0;
  const count=running?arms.count:3;
  displayUnit(762,204,'T08    /    FOUNDRY','0'+count,count);
  for(let i=-2;i<=2;i++){
   const col=i===0?orange:ink;
   curve([589+i*3,303],[[589+i*3,330,535+i*3,346,535+i*3,367],[535+i*3,369,535+i*3,372,535+i*3,384]],.75)
  }
  panel(575,297,28,10,1,metal);panel(521,380,28,12,1,metal);
  for(let i=-2;i<=2;i++)oval(535+i*5,386,1.2,i?ink:orange,null);
  printAt('P16    /    LOGIC DIE',616,318,9);printAt('0'+count+'  ALLOY    /    0'+(issued?1:0)+'  K16',616,331,8);
  panel(620,459,119,57,3,metal);panel(623,465,112,45,2,white);
  for(let j=0;j<15;j++){line(631+j*6,459,634+j*6,465);line(631+j*6,510,634+j*6,516)}
  chevrons(674,488);
  plate(711,447,81,81);panel(717,453,69,69,4,'#e7e7eb');
  printAt('04    /    K16 OUT',713,439,8.5);
  if(!running&&!collected){
   if(!issued)c.globalAlpha=.55;
   chip(752,488);c.globalAlpha=1
  }

  if(issued)oval(752,488,32+2*sin(4*t),null,orange,.93);
  for(let j=0;j<3;j++){
   const X=j===1?417:456,Y=394+94*j,sy=325+162.5*j;
   printAt('0'+(j+1),205,sy+3,9);
   oval(264,sy,41,metal);oval(264,sy,38,paper);
   c.setLineDash([2,2]);oval(264,sy,34,null,ink,.65);c.setLineDash([]);
   line(258,sy,270,sy);line(264,sy-6,264,sy+6);
   for(const side of [-1,1])panel(248,sy+side*24-2,32,4,1,metal);
   const lift=arms.draw(j,t,X,Y,sy);
   const a=j===1?0:(1-j)*pi/4;
   align(X,Y,a);
   for(let k=0;k<5;k++){
    const size=[10,15,20,26.7,31.75][k];
    const compression=4*sin(2.4*t-j-.6*k)+7*lift;
    align(k*11+compression,0);
    if(k===2||k===3)spin(size,6,size*.21,t*(j===1?-.53:.42)+k,-2);
    else disc(0,0,size);
    c.restore()
   }
   c.restore()
  }
  align(549+2*impact,488-3*impact);
  for(let j=0;j<24;j++){
   const a=tau*j/24+.055*sin(.96*t),r=91+2*sin(1.62*t+j*.71)-5*stamp;
   disc(r*cos(a),r*sin(a),j%3===0?12:8.6)
  }
  oval(0,0,84,metal);oval(0,0,80,white);rim(77,96,t*.09);oval(0,0,64,paper);
  for(let i=0;i<4;i++){
   align(0,0,i*pi/2);
   const ram=39-11*stamp+2*impact+2*sin(2*t)*(!running);
   panel(ram,-9,62-ram,18,1,metal);
   for(let x=ram;x<60;x+=3)line(x,-8,x,8,ink,.55);
   panel(ram-9,-21,16,42,3,white);line(ram+1,-13,ram+1,13,orange,3);
   c.restore()
  }
  if(!running||e<=4.26)chip(0,0,true);
  if(e>=3.55&&e<4.25){const f=(e-3.55)/.7;c.globalAlpha=1-f;oval(0,0,29+54*f,null,orange,1.7)}
  c.restore();
  if(running&&e>4.26)chip(mix(549,752,smooth((e-4.26)/1.34)),488);
  bar(305,752);printAt('alloy_01',345,750,7.6);printAt('+1',345,760,7.6,orange);
  chip(589,752);printAt('logic_01',626,750,7.6);printAt('+1',626,760,7.6,orange)
 }
 function draw(t){
  c.save();c.lineJoin='round';c.lineCap='round';
  if(dock)drawDock(t);else if(mill)drawMill(t);else drawPress(t);
  c.restore()
 }
 return {draw,update,controls,activate,key}
}
