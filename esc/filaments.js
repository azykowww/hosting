'use strict';
// Variable-width vector outlines. Samples evaluate a continuous curve, not links
// or rigid sprites. A shared tangent through every sample keeps both edges C1.
function filamentPen(c,ink){
 const x=new Float64Array(256),y=x.slice(),lx=x.slice(),ly=x.slice(),rx=x.slice(),ry=x.slice(),w=x.slice();
 let n=0;
 function add(X,Y,r){x[n]=X;y[n]=Y;w[n++]=r}
 function side(X,Y,i,end,step){
  for(;i!==end;i+=step){
   const b=i+step,a=i===0||i===n-1?i:i-step,d=b===end?b:b+step;
   c.bezierCurveTo(X[i]+(X[b]-X[a])/6,Y[i]+(Y[b]-Y[a])/6,
    X[b]-(X[d]-X[i])/6,Y[b]-(Y[d]-Y[i])/6,X[b],Y[b])
  }
 }
 function paint(color=ink){
  const last=n-1;
  for(let i=0;i<n;i++){
   const a=i?i-1:0,b=i<last?i+1:last,dx=x[b]-x[a],dy=y[b]-y[a];
   const k=w[i]/(Math.sqrt(dx*dx+dy*dy)||1);
   lx[i]=x[i]-dy*k;ly[i]=y[i]+dx*k;rx[i]=x[i]+dy*k;ry[i]=y[i]-dx*k
  }
  c.beginPath();c.moveTo(lx[0],ly[0]);side(lx,ly,0,last,1);
  c.quadraticCurveTo(x[last]+ly[last]-ry[last],y[last]+rx[last]-lx[last],rx[last],ry[last]);
  side(rx,ry,last,0,-1);c.closePath();c.fillStyle=color;c.fill();n=0
 }
 return {add,paint}
}

// Round the room outline once, then tabulate its radius. The live tips
// can trace the walls and the concave shoulders without crossing the shell.
function choirTouch(c,ink,outline,cx,cy){
 const {sin,cos,atan2,PI,min,max,sqrt}=Math,tau=2*PI;
 const pen=filamentPen(c,ink),N=4096,wall=new Float64Array(N+1),map=[];
 const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 for(let i=0;i<outline.length;i++){
  const [x,y]=outline[i];
  const [px,py]=outline[(i+outline.length-1)%outline.length],[nx,ny]=outline[(i+1)%outline.length];
  const corner=(x-px)*(ny-y)-(y-py)*(nx-x)<0?3:9;
  function trim(j){
   const [u,v]=outline[(j+outline.length)%outline.length],h=u-x,k=v-y;
   const f=min(.38,corner/Math.hypot(h,k));return [x+h*f,y+k*f]
  }
  const [ax,ay]=trim(i-1),[bx,by]=trim(i+1);
  for(let j=0;j<=12;j++){
   const s=j/12,t=1-s,X=ax*t*t+2*x*s*t+bx*s*s-cx,Y=ay*t*t+2*y*s*t+by*s*s-cy;
   map.push([atan2(Y,X),X,Y])
  }
 }
 map.sort((a,b)=>a[0]-b[0]);
 const first=map[0],last=map[map.length-1];
 map.push([first[0]+tau,first[1],first[2]]);map.unshift([last[0]-tau,last[1],last[2]]);
 for(let j=0,i=0;j<N;j++){
  const a=j*tau/N-PI;
  while(map[i+1][0]<a)i++;
  const [,x,y]=map[i],[,u,v]=map[i+1];
  wall[j]=(x*v-y*u)/(cos(a)*(v-y)-sin(a)*(u-x))
 }
 wall[N]=wall[0];
 // Ease the sweep around steep parts of the contour. Within this angular
 // window give equal time to equal distances along the wall.
 const trace=new Float64Array(N+1);
 for(let i=0;i<N;i++){
  const half=105;
  let total=0;
  for(let k=i-half;k<i+half;k++){
   const h=k&(N-1);
   total+=Math.hypot(wall[h+1]-wall[h],wall[h]*tau/N)
  }
  let remain=total*.5;
  for(let k=i-half;k<i+half;k++){
   const h=k&(N-1),len=Math.hypot(wall[h+1]-wall[h],wall[h]*tau/N);
   if(remain<=len){trace[i]=(k-i+remain/len)*tau/N;break}
   remain-=len
  }
 }
 trace[N]=trace[0];
 function sweep(a){
  const q=(a/tau+.5)*N,i=Math.floor(q),j=i&(N-1);
  return a+trace[j]+(trace[j+1]-trace[j])*(q-i)
 }
 function radius(a){
  const q=(a/tau+.5)*N,i=Math.floor(q),j=i&(N-1);
  return wall[j]+(wall[j+1]-wall[j])*(q-i)
 }
 // Each tip leaves its resting envelope for a brief, independent probe.
 // Once planted the contact stays in room space as its socket moves on.
 const probes=Array.from({length:24},()=>({start:Math.random()*9-2.8,hold:.25+Math.random()*.42}));
 return (t,i,angle,root,beat)=>{
  for(let j=-1;j<=1;j++){
   const phase=2.69*i+1.81*j,p=probes[3*i+j+1];
   if(t>p.start+2.6+p.hold){
    p.start=t+4+Math.random()*8;p.hold=.24+Math.random()*.47;p.target=null
   }
   const age=t-p.start;
   const contact=ease(age/1.26)*(1-ease((age-1.26-p.hold)/1.34));
   const slide=sin(t*.72+phase)+.35*sin(t*1.37+phase*2);
   const freeEnd=sweep(angle+j*.122+.065*slide+.038*sin(phase+t*.43));
   if(age>=0&&p.target==null)p.target=sweep(angle+j*.113+.105*(Math.random()-.5));
   const end=freeEnd+((p.target??freeEnd)-freeEnd)*contact;
   const r=radius(end),rest=root+min(184+29*sin(phase+.87*t),(r-root)*(.59+.09*cos(phase+t*.82)));
   const reach=rest+(r-1.1-rest)*contact;
   const curl=(.052+.034*sin(phase+1.8*t))*(1-contact);
   for(let k=0;k<=40;k++){
    const s=k/40,v=1-s,bell=4*s*v;
    const wave=sin(1.33*t+phase-7*s)+.45*sin(2.07*t+phase*2-12*s);
    const a=angle+(end-angle)*ease(s)+bell*(.062*wave+.024*j+.011*beat)+
      s*s*v*(.16*slide+.31*j)+curl*s*s*sin(10*v);
    const raw=root+(reach-root)*(s+.46*s*s*v)+bell*(7*wave+beat*6);
    const limit=radius(a)-1-14*(1-contact*s**5),delta=limit-raw;
    const d=raw+.5*(delta-sqrt(delta*delta+bell*124+.02));
    pen.add(cx+cos(a)*d,cy+sin(a)*d,.34+.79*v*v+.13*bell+.17*contact*s**9)
   }
   pen.paint(j===0?ink:'#372d59')
  }
 }
}
// Three independent muscles. A press request keeps any existing grip and
// queues idle sockets. Only a completed handoff advances the die.
function foundryArms(c,ink,bar){
 const {sin,cos,PI,max,min}=Math;
 const pen=filamentPen(c,ink);
 const phase=[.68,2.95,5.51],pending=[false,false,false],sent=[false,false,false];
 const speed=[.81,.86,.78],release=4.18,ready=5.96;
 let busy=false,cast=-100,loaded=0;
 const ease=x=>x<=0?0:x>=1?1:x*x*x*(10+x*(6*x-15));
 function feed(j){
  if(phase[j]>=ready)phase[j]=0;
  else if(phase[j]>=release)pending[j]=true
 }
 function run(){
  busy=true;sent.fill(false);loaded=0;
  let delay=0;
  for(let j=0;j<3;j++){
   if(phase[j]>=ready){phase[j]=-delay;delay+=.83}
   else if(phase[j]>=release)pending[j]=true
  }
 }
 function advance(dt,t){
  for(let j=0;j<3;j++){
   const prev=phase[j];
   let a=prev+dt*(busy?1.13:speed[j]);
   if(prev<release&&a>=release&&busy&&!sent[j]){
    sent[j]=true;
    if(++loaded===3)cast=t
   }
   if(a>=ready){
    if(pending[j]){pending[j]=false;a=0}
    else if(busy)a=ready;
    else if(a>8.5+.24*j)a=0
   }
   phase[j]=a
  }
  if(busy&&loaded===3&&t>=cast+2.42){
   busy=false;
   for(let j=0;j<3;j++)phase[j]=max(phase[j],ready+j*1.04);
   return true
  }
  return false
 }
 // The proximal part is a travelling field of curvature, with slack taken
 // up by the pull. The distal part is integrated from tangent angles. That
 // lets the contact front roll down the tip and peel off in reverse order.
 function finger(j,k,t,a,X,Y,bx,by,rot,pull){
  const outer=k<2,sign=k%2?1:-1,id=j*2.7+k*1.44;
  const lag=.113*k+.039*sin(id);
  const reach=ease((a-lag)/1.14),land=ease((a-.81-lag)/.71);
  const coil=ease((a-1.11-lag)/.78);
  const peel=ease((a-3.57+.077*k)/.89);
  const loose=ease((a-4.1-.08*k)/1.45);
  const grip=coil*(1-peel),free=1-reach+loose;
  const radius=outer?13.15:9.9;
  const gather=land*(1-peel);
  const slotY=325+162.5*j;
  const waitX=X-(X-264)*(.41+.07*sin(t*1.4+id)+.047*cos(.68*t+j))+(outer?-6:3);
  const waitY=Y+(slotY-Y)*.43+sign*(outer?33:13)+10*sin(t*1.7-id);
  const pinX=outer?15:21-3*sign*grip;
  const pinY=sign*(radius+(1-gather)*(outer?17:10)+11*reach*(1-land));
  const ca=cos(rot),sa=sin(rot);
  let u=bx+pinX*ca-pinY*sa,v=by+pinX*sa+pinY*ca;
  const bend=sign*(outer?1:.56);
  const delta=X-22-u-peel*(outer?-18:-9);
  u=X-22-.5*(delta+Math.sqrt(delta*delta+16));
  v+=bend*peel*20;
  const tx=u+(waitX-u)*free,ty=v+(waitY-v)*free;
  const dx=tx-X,dy=ty-Y;
  const turn=rot*gather+(outer?0:.045*sign*grip)+.36*sin(1.69*t+id)*free-.14*bend*(1-gather);
  const tangent=dx*Math.tan(turn);
  const span=Math.hypot(dx,dy),weight=min(1,span/116)*min(1,-dx/52);
  const tension=grip*sin(PI*pull);
  for(let n=0;n<=60;n++){
   const f=n/60,z=1-f,h=f*f*(3-2*f),env=16*f*f*z*z;
   const wave=sin(2.12*t-8.6*f+id)+.39*sin(3.43*t-13*f-.8*id);
   const slack=(1-.63*tension)*(7.8*wave+4.4*cos(1.07*t-4*f+j));
   const arch=bend*(19+8*sin(1.42*t+j-3*f))-(1-j)*11;
   const x=X+dx*f+env*weight*(4*sin(1.82*t-7*f+id)-5*(1-j)*bend);
   const y=Y+dy*h-z*f*f*tangent+env*weight*(arch+slack);
   const thick=.68+.54*z*z+.19*sin(PI*f)+.21*gather*ease((f-.65)/.35);
   pen.add(x,y,thick)
  }
  // Opposite pairs wrap the far rim and the near face. The leading tips
  // follow the long side first, then roll over the rounded corners.
  const length=(outer?54.5:25+sign*.84)*(1-.29*(peel-loose)),steps=45,ds=length/steps;
  let x=tx,y=ty;
  for(let n=0;n<steps;n++){
   const l=(n+.5)*ds,f=l/length;
   const hook=outer?
    1.56*ease((l-31.7)/11)+1.49*ease((l-46)/10):
    (4.5+.23*sign)*ease((l-4)/21);
   const searching=(2.56+1.36*sin(1.93*t+id-2*f))*f+.94*sin(3.1*f+t*1.57+id)*f;
   const open=sign*((1-gather)*searching-1.85*(land-coil)*f-1.69*(peel-loose)*f);
   const heading=turn+sign*grip*hook+open;
   x-=ds*cos(heading);y-=ds*sin(heading);
   pen.add(x,y,(.68+.21*gather)*(1-.66*f**1.8)+.13*grip*sin(f*PI))
  }
  pen.paint(outer?'#39305f':ink)
 }
 function draw(j,t,X,Y,sy){
  const a=phase[j],pull=ease((a-2.28)/1.9);
  const lift=sin(PI*pull),squeeze=ease((a-1.74)/.53);
  const rot=lift*((1-j)*.37+.17*sin(a*4.65+j))+.54*(1-j)*ease((pull-.7)/.3)+.043*squeeze*(1-pull)*sin(j+4*t);
  // A loaded grip carries the billet through an arc. It passes under the lip
  // before the distal strands fully release their hold.
  const bx=264+(X+24-264)*pull,by=sy+(Y-sy)*pull+19*(1-j)*ease((pull-.76)/.24)+lift*(8*sin(a*3.1+j)-13*(1-j));
  for(let k=0;k<2;k++)finger(j,k,t,a,X,Y,bx,by,rot,pull);
  if(a<release)bar(bx,by,rot);
  if(a>4.91){
   const emerging=ease((a-4.91)/.94);
   c.save();c.beginPath();c.rect(240,sy-12,48*emerging,24);c.clip();bar(264,sy);c.restore()
  }
  for(let k=2;k<4;k++)finger(j,k,t,a,X,Y,bx,by,rot,pull);
  return lift
 }
 return {run,feed,advance,draw,get busy(){return busy},get count(){return loaded},get cast(){return cast}}
}
