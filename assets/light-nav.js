(()=>{
const menu=document.getElementById('toggle'),bar=document.querySelector('header');
function closeNav(){bar.classList.remove('expanded');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',String(bar.classList.toggle('expanded')))});
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('expanded')){closeNav();menu.focus()}});

function reveal(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target)return;
  const fold=target.closest('details.extra');
  if(fold){fold.open=true;target.scrollIntoView();}
}
if(location.protocol==='file:')document.addEventListener('DOMContentLoaded',()=>{
  for(const a of document.querySelectorAll('main a[href$="/"]')){
    if(a.protocol==='file:')a.href+='index.html';
  }
});
window.addEventListener('hashchange',reveal);
reveal();
})();