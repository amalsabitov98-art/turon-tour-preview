(()=>{
  const uz=document.documentElement.lang==='uz';
  const map={'':'site-uz','index':'site-uz','site':'site-uz','visas':'visas-uz','karadeniz':'karadeniz-uz','about':'about-uz','privacy':'privacy-uz','terms':'terms-uz','blog/':'blog/index-uz','blog/index':'blog/index-uz','blog/turtsiya-viza':'blog/turtsiya-viza-uz','blog/shengen-viza':'blog/shengen-viza-uz','blog/kitay-bez-vizy':'blog/kitay-bez-vizy-uz','blog/egipet-viza':'blog/egipet-viza-uz','blog/tailand-viza':'blog/tailand-viza-uz','blog/bezvizovye-strany':'blog/bezvizovye-strany-uz'};
  const path=location.pathname;
  const routes=Object.keys(map).concat(Object.values(map))
    .flatMap(page=>page&&!page.endsWith('/')?[[page,page],[page+'.html',page]]:[[page,page]])
    .sort(([a],[b])=>b.length-a.length);
  const match=routes.find(([route])=>path.endsWith('/'+route));
  const current=match?.[1];
  const base=match?path.slice(0,path.length-match[0].length):path.slice(0,path.lastIndexOf('/')+1);
  function change(target){const old=Object.hasOwn(map,target)?target:Object.keys(map).find(k=>map[k]===target);if(old===undefined)return;const next=uz?old:map[old];if(next!==undefined)location.href=base+next+location.search+location.hash}
  function translateHref(a){let raw=a.getAttribute('href');if(!raw||raw[0]==='#'||/^(?:https?:|mailto:|tel:|javascript:)/i.test(raw))return;let url=new URL(a.href);if(url.origin!==location.origin||!url.pathname.startsWith(base))return;let key=url.pathname.slice(base.length).replace(/\.html$/,'');if(Object.hasOwn(map,key)){url.pathname=base+map[key];a.href=url.href}}
  document.addEventListener('click',e=>{let button=e.target.closest('button');if(button){if(button.classList.contains('js-uz')){e.stopImmediatePropagation();e.preventDefault();if(!uz)change(current!==undefined?current:'')}else if(uz&&(button.closest('.lang')||button.closest('.fx-lang'))&&button.textContent.trim()==='RU'){e.stopImmediatePropagation();e.preventDefault();change(current!==undefined?current:'site-uz')}}if(uz){let a=e.target.closest('a');if(a)translateHref(a)}},true);
  if(uz){document.querySelectorAll('.lang').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('js-uz')))));document.querySelectorAll('a[href]').forEach(translateHref);let foot=document.querySelector('.fx-lang');if(foot)foot.innerHTML='<button type="button">RU</button><span class="fx-cur" aria-current="true">UZ</span>'}
  if(!document.querySelector('.lang')){let header=document.querySelector('header');if(header){let target=header.querySelector('.bar-in')||header;let button=document.createElement('button');button.type='button';button.textContent=uz?'RU':'UZ';if(!uz)button.className='js-uz';button.style.cssText='margin-left:8px;padding:6px 11px;min-height:38px;min-width:38px;border-radius:999px;white-space:nowrap;font:inherit;font-weight:700;cursor:pointer;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);color:inherit;flex:none';if(uz)button.addEventListener('click',()=>change(current));target.appendChild(button)}}
})();
