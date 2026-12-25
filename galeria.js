(()=>{
const g=document.querySelector('.fg');if(!g)return;
const tr=g.querySelector('.tr'),pt=[...g.querySelectorAll('.pt i')],fs=[...g.querySelectorAll('.t3 button')],N=pt.length,M=fs.length;
const sm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
const at=e=>Math.round(e.scrollLeft/e.clientWidth);
const go=(e,i,n,b)=>e.scrollTo({left:((i+n)%n)*e.clientWidth,behavior:b||sm()});
const keys=(e,n)=>k=>{if(k.key==='ArrowRight'||k.key==='ArrowLeft'){k.preventDefault();go(e,at(e)+(k.key==='ArrowRight'?1:-1),n)}};
g.querySelector('.a').onclick=()=>go(tr,at(tr)-1,N);
g.querySelector('.p').onclick=()=>go(tr,at(tr)+1,N);
tr.addEventListener('keydown',keys(tr,N));
tr.addEventListener('scroll',()=>{const i=at(tr);pt.forEach((d,j)=>d.classList.toggle('on',i===j))},{passive:true});
const d=document.createElement('dialog');d.id='fz';d.setAttribute('aria-label','Fotos ampliadas');
d.innerHTML='<div class="z"></div><span class="c"></span><button type="button" class="x" aria-label="Fechar">✕</button><button type="button" class="a" aria-label="Foto anterior">‹</button><button type="button" class="p" aria-label="Próxima foto">›</button>';
document.body.append(d);
const z=d.querySelector('.z'),c=d.querySelector('.c');
let k=0;const cnt=()=>{if(!d.open)return;k=at(z);c.textContent=(k+1)+' / '+M};
const open=i=>{const en=document.documentElement.dataset.l==='en';
z.innerHTML=fs.map(b=>{const m=b.firstElementChild,t=en&&b.dataset.en||m.alt;return '<figure><img src="'+m.getAttribute('src')+'" alt="'+t+'" loading="lazy" width="1080" height="900"><figcaption>'+t+'</figcaption></figure>'}).join('');
d.showModal();document.documentElement.style.overflow='hidden';go(z,i,M,'instant');cnt()};
fs.forEach((b,i)=>b.addEventListener('click',()=>open(i)));
z.addEventListener('scroll',cnt,{passive:true});
d.addEventListener('keydown',keys(z,M));
d.querySelector('.a').onclick=()=>go(z,at(z)-1,M);
d.querySelector('.p').onclick=()=>go(z,at(z)+1,M);
d.querySelector('.x').onclick=()=>d.close();
d.addEventListener('close',()=>{document.documentElement.style.overflow='';go(tr,Math.floor(k/3),N,'instant')});
})();
(()=>{
const H=document.documentElement,P=document.querySelector('.mp:not(.e)'),E=document.querySelector('.mp.e');if(!P)return;
const pt0=P.innerHTML,T={en:['What is close to the apartment, with walking times','Map of what is close to the apartment, on foot'],es:['Lo que hay cerca del apartamento, con el tiempo a pie','Mapa de lo que hay cerca del apartamento, a pie'],fr:["Ce qu'il y a près de l'appartement, avec le temps à pied","Carte de ce qu'il y a près de l'appartement, à pied"]};
const n=(navigator.language||'pt').slice(0,2).toLowerCase(),ok=l=>T[l]||l==='pt'?l:'en';
let now='pt';
const pick=()=>{if(H.dataset.l)return H.dataset.l==='pt'?'pt':(n==='es'||n==='fr'?n:'en');const h=H.lang.slice(0,2).toLowerCase();return ok(h==='pt'?n:h)};
const run=()=>{const l=pick();if(l===now)return;now=l;if(l==='pt'){P.innerHTML=pt0;return}
const f=['lista','mapa'].map(k=>'/perto-'+k+'-'+l+'.jpg');
Promise.all(f.map(s=>new Promise((y,x)=>{const i=new Image;i.onload=y;i.onerror=x;i.src=s}))).then(()=>{if(now!==l)return;const b=E&&H.dataset.l!=='pt'?E:P;
b.innerHTML=f.map((s,i)=>'<img src="'+s+'" alt="'+T[l][i]+'" width="1170" height="1277">').join('');
if(b===E)E.style.cssText='max-width:1000px;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))'}).catch(()=>{now='pt'})};
new MutationObserver(run).observe(H,{attributes:true,attributeFilter:['lang','data-l']});run();
})();
/* Reels do Instagram: para somar um, acrescente uma linha em V */
(()=>{
const V=[
['DhYfJ2TOzRX','Fábio Jr.','6 MAR','/fabio-jr-farmasi-arena/'],
['DhMAbBTPoHS','Por dentro','3 quartos','','/verde1.jpg']
];
const p=location.pathname,home=p==='/'||p==='/index.html',hub=p==='/eventos/',L=home||hub?V:V.filter(v=>v[3]&&(p===v[3]||p==='/en'+v[3]));if(!L.length)return;
const H=document.documentElement,en=()=>/^en/.test(H.lang),t=(a,b)=>'<span class="vp">'+a+'</span><span class="ve">'+b+'</span>';
const s=document.createElement('style');s.textContent='.ve,html[lang^=en] .vp{display:none}html[lang^=en] .ve{display:inline}.vr{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 0 12px}.vr button{position:relative;flex:none;width:min(46vw,210px);aspect-ratio:9/16;border:0;border-radius:20px;overflow:hidden;cursor:pointer;scroll-snap-align:start;padding:16px;text-align:left;color:#F4F6F3;font:400 clamp(20px,5.4vw,27px)/1.05 "Archivo Black","Arial Black",sans-serif;background:linear-gradient(105deg,transparent 22%,rgba(255,141,187,.38) 30%,transparent 40%),linear-gradient(75deg,transparent 58%,rgba(255,141,187,.38) 68%,transparent 76%),radial-gradient(circle at 50% 60%,#1f8a77,#0a332c)}.vr button.f{background-size:cover;background-position:center}.vr b{position:absolute;left:16px;right:12px;bottom:58px;font-weight:400}.vr i{position:absolute;left:16px;bottom:16px;padding:6px 12px;border-radius:10px;background:#FF8DBB;color:#0B2420;font:800 16px/1.2 "DM Sans",Arial,sans-serif}.vr u{position:absolute;left:50%;top:34%;width:64px;height:64px;margin:-32px;border-radius:50%;background:#FF8DBB}.vr u:after{content:"";position:absolute;left:25px;top:19px;border:13px solid transparent;border-left:20px solid #0B2420;border-right:0}.vr button:focus-visible,#vj button:focus-visible{outline:3px solid #0B2420;outline-offset:3px}#vj{border:0;padding:0;background:#fff;border-radius:18px;width:min(94vw,420px);height:min(90vh,760px);overflow:hidden}#vj::backdrop{background:rgba(6,35,30,.85)}#vj iframe{display:block;width:100%;height:calc(100% - 60px);border:0}#vj div{height:60px;display:flex;justify-content:space-between;align-items:center;padding:0 14px;background:#0E4B41}#vj a{color:#F4F6F3;font:700 16px "DM Sans",Arial,sans-serif}#vj button{width:44px;height:44px;border:0;border-radius:50%;background:#FF8DBB;color:#0B2420;font-size:20px;cursor:pointer}';document.head.append(s);
const x=document.createElement('section');x.id='videos';
x.innerHTML='<h2 style="margin-bottom:18px">'+t(L.length>1?'Veja os vídeos':'Veja o vídeo',L.length>1?'Watch the videos':'Watch the video')+'</h2><div class="vr">'+L.map((v,i)=>'<button type="button" data-i="'+i+'" aria-label="Vídeo: '+v[1]+'"'+(v[4]?' class="f" style="background-image:linear-gradient(transparent 45%,rgba(6,35,30,.9)),url('+v[4]+')"':'')+'><u></u><b>'+(v[4]?t(v[1],'Take a look'):v[1])+'</b><i>'+(v[4]?t(v[2],'3 bedrooms'):v[2])+'</i></button>').join('')+'</div>';
const a=home?document.querySelector('section.rev'):hub?document.querySelector('main section'):document.querySelector('#ev').nextElementSibling;if(!a)return;a.before(x);
const d=document.createElement('dialog');d.id='vj';d.setAttribute('aria-label','Vídeo');d.innerHTML='<div><a target="_blank" rel="noopener"></a><button type="button" aria-label="Fechar">✕</button></div>';document.body.append(d);
const c=()=>{const f=d.querySelector('iframe');f&&f.remove()};
x.querySelectorAll('button').forEach(b=>b.onclick=()=>{const u='https://www.instagram.com/reel/'+L[b.dataset.i][0]+'/',f=document.createElement('iframe');f.src=u+'embed/';f.title=L[b.dataset.i][1];f.allow='autoplay; encrypted-media; fullscreen';c();d.append(f);const l=d.querySelector('a');l.href=u;l.textContent=en()?'Open on Instagram':'Abrir no Instagram';d.showModal()});
d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',c);
})();
