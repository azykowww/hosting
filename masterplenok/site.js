const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const toggle=state=>{
 $('nav').classList.toggle('open',state);
 $('#menu').setAttribute('aria-expanded',state);
 $('#menu').textContent=state?'×':'☰';
};
$('#menu').onclick=()=>toggle(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav')) toggle(false)});
$('form').onsubmit=e=>{
 e.preventDefault();
 const form=e.target.elements;
 location.href='https://wa.me/79859201909?text='+encodeURIComponent('Здравствуйте! Прошу рассчитать стоимость. '+form.car.value+' — '+form.task.value);
};
all('.quote').forEach(el=>el.onclick=()=>{
 const parent=el.closest('tr,.preview,.box');
 $('textarea').value=(parent?.innerText||parent?.textContent||el.textContent).replace(/Рассчитать ↗|Запросить расчёт ↗/g,'').replace(/\s+/g,' ').trim();
});
if($('.filters')){
 const filter=()=>{
 const q=$('.filters input').value.trim().toLowerCase(),i=$('.filters select').selectedIndex-1;
 let count=0;
 all('#media-gallery .card').forEach(card=>{
 card.hidden=!(i<0||card.classList.contains('c'+i))||!card.textContent.toLowerCase().includes(q);
 if(!card.hidden)count++;
 });
 all('section[id$="-prices"]').forEach((section,j)=>{
 let matches=0;
 section.querySelectorAll('tr:not(:first-child)').forEach(row=>{
 row.hidden=!row.textContent.toLowerCase().includes(q);
 if(!row.hidden)matches++;
 });
 section.hidden=!matches||(i>=0&&j%6!==i);
 if(!section.hidden)count++;
 });
 $('#empty').hidden=count>0;
 $('#pr-reference')?.toggleAttribute('hidden',!all('section[id^="reference-"]').some(s=>!s.hidden));
 };
 $('.filters').oninput=filter;
}
if($('.preview')){
 const pic=$('.sample img'),name=$('.preview h3'),slider=$('.preview input');
 if(slider){
 slider.oninput=()=>{pic.style.opacity=1-slider.value/125;name.textContent='Затемнение · '+slider.value+'%'};
 slider.oninput();
 }else{
 const texture=$('.preview select');
 texture.onchange=()=>{
 const chip=$('.chosen');
 name.textContent=chip.title+' · '+texture.value;
 $('.sample').style.setProperty('--paint',chip.style.background);
 pic.style.filter=['contrast(1.15)','contrast(.94)','contrast(.73)'][texture.selectedIndex];
 };
 all('.chips button').forEach(b=>b.onclick=()=>{
 $('.chosen')?.classList.remove('chosen');b.classList.add('chosen');texture.onchange();
 });
 $('.chips button').click();
 }
}
