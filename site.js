const m=document.querySelector('.menu'),nav=document.querySelector('#nav');
function menu(open){m.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
m.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);m.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
function switcher(el,btn,item,photo=false){
 const items=el.querySelectorAll(item),buttons=el.querySelectorAll(btn);
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach((v,n)=>v.setAttribute('aria-pressed',i===n));items.forEach((v,n)=>{if(photo)v.classList.toggle('show',i===n);else v.hidden=n!==i})});
}
document.querySelectorAll('.tabs').forEach(el=>switcher(el,'.choices button','.panel'));
const scene=document.querySelector('.scene');if(scene)switcher(scene,'.dots button','.window img',true);
