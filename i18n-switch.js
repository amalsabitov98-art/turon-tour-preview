(()=>{
  const uz=document.documentElement.lang==='uz';
  const map={'':'site-uz.html','index.html':'site-uz.html','site.html':'site-uz.html','visas.html':'visas-uz.html','karadeniz.html':'karadeniz-uz.html','about.html':'about-uz.html','privacy.html':'privacy-uz.html','terms.html':'terms-uz.html','blog/':'blog/index-uz.html','blog/index.html':'blog/index-uz.html','blog/turtsiya-viza.html':'blog/turtsiya-viza-uz.html','blog/shengen-viza.html':'blog/shengen-viza-uz.html','blog/kitay-bez-vizy.html':'blog/kitay-bez-vizy-uz.html'};
  const path=location.pathname;
  const routes=Object.keys(map).concat(Object.values(map))
    .flatMap(page=>page.endsWith('.html')?[[page,page],[page.slice(0,-5),page]]:[[page,page]])
    .sort(([a],[b])=>b.length-a.length);
  const match=routes.find(([route])=>path.endsWith('/'+route));
  const current=match?.[1];
  const base=match?path.slice(0,path.length-match[0].length):path.slice(0,path.lastIndexOf('/')+1);
  function change(target){const old=Object.hasOwn(map,target)?target:Object.keys(map).find(k=>map[k]===target);if(old===undefined)return;const next=uz?old:map[old];if(next!==undefined)location.href=base+next+location.search+location.hash}
  function translateHref(a){let raw=a.getAttribute('href');if(!raw||raw[0]==='#'||/^(?:https?:|mailto:|tel:|javascript:)/i.test(raw))return;let url=new URL(a.href);if(url.origin!==location.origin||!url.pathname.startsWith(base))return;let key=url.pathname.slice(base.length);if(Object.hasOwn(map,key)){url.pathname=base+map[key];a.href=url.href}}
  document.addEventListener('click',e=>{let button=e.target.closest('button');if(button){if(button.classList.contains('js-uz')){e.stopImmediatePropagation();e.preventDefault();if(!uz)change(current!==undefined?current:'')}else if(uz&&(button.closest('.lang')||button.closest('.fx-lang'))&&button.textContent.trim()==='RU'){e.stopImmediatePropagation();e.preventDefault();change(current!==undefined?current:'site-uz.html')}}if(uz){let a=e.target.closest('a');if(a)translateHref(a)}},true);
  if(uz){document.querySelectorAll('.lang').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('js-uz')))));document.querySelectorAll('a[href]').forEach(translateHref);let foot=document.querySelector('.fx-lang');if(foot)foot.innerHTML='<button type="button">RU</button><span class="fx-cur" aria-current="true">UZ</span>'}
  if(!document.querySelector('.lang')){let header=document.querySelector('header');if(header){let button=document.createElement('button');button.type='button';button.textContent=uz?'RU':'UZ';if(!uz)button.className='js-uz';button.style.cssText='margin-left:12px;white-space:nowrap;font:inherit;font-weight:700;cursor:pointer;background:none;border:0;color:inherit';if(uz)button.addEventListener('click',()=>change(current));header.appendChild(button)}}
})();
