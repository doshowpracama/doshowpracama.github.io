/* Primeira foto diferente em cada guia */
(()=>{const f={'eventos':'sala4','perto-do-riocentro':'sala2','perto-da-farmasi-arena':'azul1','perto-do-parque-olimpico':'verde1','perto-do-rock-in-rio':'sala3','expositores-e-equipes':'trab1','estadia-longa':'coz1'}[location.pathname.split('/')[1]];if(!f)return;
const b=[...document.querySelectorAll('.fg .t3 button')],y=b.find(x=>x.firstElementChild.getAttribute('src')==='/'+f+'.jpg'),z=b[0];if(!y||y===z)return;const i=y.firstElementChild,j=z.firstElementChild;j.replaceWith(document.createComment(''));i.replaceWith(j);z.append(i);i.removeAttribute('loading');const e=z.dataset.en;z.dataset.en=y.dataset.en;y.dataset.en=e})();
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
P.innerHTML=P.innerHTML.replace('/perto-mapa-pt.jpg','/fotos/mapa-pt.jpg');const pt0=P.innerHTML,T={en:['What is close to the apartment, with walking times','Map of what is close to the apartment, on foot'],es:['Lo que hay cerca del apartamento, con el tiempo a pie','Mapa de lo que hay cerca del apartamento, a pie'],fr:["Ce qu'il y a près de l'appartement, avec le temps à pied","Carte de ce qu'il y a près de l'appartement, à pied"]};
const n=(navigator.language||'pt').slice(0,2).toLowerCase(),ok=l=>T[l]||l==='pt'?l:'en';
let now='pt';
const pick=()=>{if(H.dataset.l)return H.dataset.l==='pt'?'pt':(n==='es'||n==='fr'?n:'en');const h=H.lang.slice(0,2).toLowerCase();return ok(h==='pt'?n:h)};
const run=()=>{const l=pick();if(l===now)return;now=l;if(l==='pt'){P.innerHTML=pt0;return}
const f=['/perto-lista-'+l+'.jpg','/fotos/mapa-'+l+'.jpg'];
Promise.all(f.map(s=>new Promise((y,x)=>{const i=new Image;i.onload=y;i.onerror=x;i.src=s}))).then(()=>{if(now!==l)return;const b=E&&H.dataset.l!=='pt'?E:P;
b.innerHTML=f.map((s,i)=>'<img src="'+s+'" alt="'+T[l][i]+'" width="1170" height="1277">').join('');
if(b===E)E.style.cssText='max-width:1000px;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))'}).catch(()=>{now='pt'})};
new MutationObserver(run).observe(H,{attributes:true,attributeFilter:['lang','data-l']});run();
})();
/* Videos e eventos: quando sair um Reel, ponha o codigo dele na linha do evento */
(()=>{
/* grupo, nome, data, pagina, ultimo dia, codigo do Reel (vazio = ainda sem video), foto */
const V=[
['c','Do show pra cama','Vídeo novo','','','Dhc7Rr3OvXQ','/sala1.jpg','From show to bed','New video'],
['s','Ferrugem','10 JAN','prainha-com-ferrugem-riocentro','2027-01-10','','/azul1.jpg'],
['s','Anitta','24 JAN','ensaios-da-anitta-2027','2027-01-24','Dha-Gh2OzCE'],
['s','Fábio Jr.','6 MAR','fabio-jr-farmasi-arena','2027-03-06','DhYfJ2TOzRX'],
['s','Jão','13 MAR','jao-farmasi-arena','2027-03-13','DhY4ZSFOw4T'],
['s','Lulu Santos','19 JUN','lulu-santos-farmasi-arena','2027-06-19','DhY5GsnOipe'],
['s','Bruno & Marrone','30 OUT','bruno-e-marrone-farmasi-arena','2027-10-30','DhY5ZMVO91V'],
['s','Titãs','20 NOV','titas-farmasi-arena','2027-11-20','DhY5cXVuMIk'],
['s','Chitãozinho & Xororó','4 DEZ','chitaozinho-xororo-jorge-mateus-riocentro','2027-12-04','','/verde2.jpg'],
['f','SBC Summit Rio','2 a 4 MAR','sbc-summit-rio-2027','2027-03-04','DhY4UNvOke5'],
['f','Super Rio Expofood','16 a 18 MAR','super-rio-expofood-2027','2027-03-18','DhY4f_jO8QY'],
['f','LAAD','13 a 16 ABR','laad-2027','2027-04-16','DhY4nbauQNy'],
['f','IEM Rio','7 a 9 MAI','iem-rio-2027','2027-05-09','DhY4u6_uPPA'],
['f','Web Summit Rio','14 a 17 JUN','web-summit-rio-2027','2027-06-17','DhY41TeOFoU'],
['f','Bienal do Livro','3 a 12 SET','bienal-do-livro-rio-2027','2027-09-12','DhY5LeFOq8B'],
['f','ABAV Expo','22 a 24 SET','abav-expo-2027','2027-09-24','DhY5RP4O7FY'],
['f','Feicon Rio','5 a 7 OUT','feicon-rio-2027','2027-10-07','DhY5Vi_O5BL'],
['w','Estúdios Globo','8 min de carro','expositores-e-equipes','','DhaW38ROYE9'],
['w','Record','18 min de carro','expositores-e-equipes','','DhaXtLKOjpA']
].filter(v=>!v[4]||Date.now()<Date.parse(v[4]+'T23:59-03:00'));
const p=location.pathname,home=p==='/'||p==='/index.html'||p==='/en/',hub=p==='/eventos/',L=home||hub?V:V.filter(v=>v[5]&&v[3]&&(p==='/'+v[3]+'/'||p==='/en/'+v[3]+'/'));if(!L.length)return;
const H=document.documentElement,en=()=>/^en/.test(H.lang),t=(a,b)=>'<span class="vp">'+a+'</span><span class="ve">'+b+'</span>';
const s=document.createElement('style');s.textContent='.ve,html[lang^=en] .vp{display:none}html[lang^=en] .ve{display:inline}.vr{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 0 12px}.vg+.vg{margin-top:44px}.vg h2{margin-bottom:18px}.vg small{display:inline-block;font:800 16px/1.3 "DM Sans",Arial,sans-serif;background:#FF8DBB;color:#0B2420;border-radius:10px;padding:5px 12px;vertical-align:middle}.vr s{position:absolute;left:16px;top:16px;text-decoration:none;padding:7px 12px;border-radius:10px;border:2px solid #FF8DBB;font:800 15px/1.2 "DM Sans",Arial,sans-serif}.vr a,.vr button{text-decoration:none;box-sizing:border-box;position:relative;flex:none;width:min(46vw,210px);aspect-ratio:9/16;border:0;border-radius:20px;overflow:hidden;cursor:pointer;scroll-snap-align:start;padding:16px;text-align:left;color:#F4F6F3;font:400 clamp(20px,5.4vw,27px)/1.05 "Archivo Black","Arial Black",sans-serif;background:linear-gradient(105deg,transparent 22%,rgba(255,141,187,.38) 30%,transparent 40%),linear-gradient(75deg,transparent 58%,rgba(255,141,187,.38) 68%,transparent 76%),radial-gradient(circle at 50% 60%,#1f8a77,#0a332c)}.vr .f{background-size:cover;background-position:center}.vr a.f s{background:#0E4B41}.vr button.f{background-size:cover;background-position:center}.vr b{position:absolute;left:16px;right:12px;bottom:58px;font-weight:400}.vr i{position:absolute;left:16px;bottom:16px;padding:6px 12px;border-radius:10px;background:#FF8DBB;color:#0B2420;font:800 16px/1.2 "DM Sans",Arial,sans-serif}.vr u{position:absolute;left:50%;top:34%;width:64px;height:64px;margin:-32px;border-radius:50%;background:#FF8DBB}.vr u:after{content:"";position:absolute;left:25px;top:19px;border:13px solid transparent;border-left:20px solid #0B2420;border-right:0}.vr a:focus-visible,.vr button:focus-visible,#vj button:focus-visible{outline:3px solid #0B2420;outline-offset:3px}#vj{border:0;padding:0;background:#fff;border-radius:18px;width:min(94vw,420px);height:min(90vh,calc(min(94vw,420px)*1.25 + 157px));overflow:hidden}#vj::backdrop{background:rgba(6,35,30,.85)}#vj iframe{display:block;width:100%;height:900px;border:0}#vj div{height:60px;display:flex;justify-content:space-between;align-items:center;padding:0 14px;background:#0E4B41}#vj a{color:#F4F6F3;font:700 16px "DM Sans",Arial,sans-serif}#vj button{width:44px;height:44px;border:0;border-radius:50%;background:#FF8DBB;color:#0B2420;font-size:20px;cursor:pointer}';document.head.append(s);
const eng=['sbc-summit-rio-2027','laad-2027','iem-rio-2027','web-summit-rio-2027'],me=q=>q.replace(' a ','–').replace('ABR','APR').replace('MAI','MAY').replace('SET','SEP').replace('OUT','OCT').replace('de carro','by car');
const card=v=>{const n=v[0]==='c'?t(v[1],v[7]||'Take a look'):v[1].replace('&','&amp;'),q=v[0]==='c'?t(v[2],v[8]||'3 bedrooms'):t(v[2],me(v[2]));return v[5]?'<button type="button" data-r="'+v[5]+'" aria-label="Vídeo: '+v[1].replace('&','e')+'"'+(v[6]?' class="f" style="background-image:linear-gradient(transparent 45%,rgba(6,35,30,.9)),url('+v[6]+')"':'')+'><u></u><b>'+n+'</b><i>'+q+'</i></button>':'<a href="/'+v[3]+'/" data-e="'+(eng.includes(v[3])?1:'')+'"'+(v[6]?' class="f" style="background-image:linear-gradient(rgba(6,35,30,.55),rgba(6,35,30,.1) 30%,transparent 45%,rgba(6,35,30,.92)),url('+v[6]+')"':'')+'><s>'+t('Onde ficar ›','Where to stay ›')+'</s><b>'+n+'</b><i>'+q+'</i></a>'};
const x=document.createElement('section');x.id='videos';const G=home||hub?[['s','Próximos shows','Upcoming concerts','🚗 Até 7 min de carro','🚗 Up to 7 min by car'],['f','Feiras e eventos','Trade shows and events','',''],['w','Para quem vem trabalhar','Here for work','',''],['c','Conheça o apartamento','See the apartment','','']]:[['','Veja o vídeo','Watch the video','','']];
x.innerHTML=G.map(g=>{const l=g[0]?L.filter(v=>v[0]===g[0]):L;return l.length?'<div class="vg"><h2>'+t(g[1],g[2])+(g[3]?' <small>'+t(g[3],g[4])+'</small>':'')+'</h2><div class="vr">'+l.map(card).join('')+'</div></div>':''}).join('');
x.querySelectorAll('a[data-e="1"]').forEach(a=>a.addEventListener('click',()=>{if(en())a.href=a.getAttribute('href').replace(/^\/(en\/)?/,'/en/')}));
const a=home?document.querySelector('section.rev'):hub?document.querySelector('main section'):(document.querySelector('#ev')||document.querySelector('main section')).nextElementSibling;if(!a)return;a.before(x);
const d=document.createElement('dialog');d.id='vj';d.setAttribute('aria-label','Vídeo');d.innerHTML='<div><a href="https://www.instagram.com/doshowpracama/" target="_blank" rel="noopener"></a><button type="button" aria-label="Fechar">✕</button></div>';document.body.append(d);
const c=()=>{const f=d.querySelector('iframe');f&&f.remove()};
x.querySelectorAll('button').forEach(b=>b.onclick=()=>{const u='https://www.instagram.com/reel/'+b.dataset.r+'/',f=document.createElement('iframe');f.src=u+'embed/';f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; fullscreen';c();d.append(f);const l=d.querySelector('a');l.href=u;l.textContent=en()?'Open on Instagram':'Abrir no Instagram';d.showModal()});
d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',c);
})();
(()=>{document.querySelectorAll('.pe').forEach(p=>{if(/^(Calendário aberto|Calendar open)/.test(p.textContent))p.innerHTML='<a href="https://www.airbnb.com.br/rooms/1842428223780617694#availability-calendar" style="color:inherit">📅 '+p.textContent+' ›</a><br>💚 '+(/^Cal.*open/.test(p.textContent)?'Book 6 months ahead or more and get a discount':'Reservando 6 meses antes ou mais, tem desconto')});document.querySelectorAll('a.btn').forEach(a=>{if(/^(Ver datas disponíveis|See available dates)$/.test(a.textContent))a.href+='#availability-calendar'})})();

/* Reservas: Airbnb em destaque; Booking e Vrbo no destaque Reservar e no fim da pagina */
(()=>{
const f=document.querySelector('a.fixo');if(!f)return;
const H=document.documentElement,q=new URL(f.href).searchParams,o=q.get('check_out'),i=Date.parse(o)>Date.now()&&q.get('check_in'),en=()=>/^en/.test(H.lang);
const u=()=>['https://www.booking.com/hotel/br/3br-barra-olimpica-riocentro-parque-olimpico.'+(en()?'en-gb':'pt-br')+'.html'+(i?'?checkin='+i+'&checkout='+o:''),'https://www.vrbo.com/'+(en()?'en-gb/p':'pt-br/imovel/p')+'20354979'+(i?'?chkin='+i+'&chkout='+o:'')];
const s=document.createElement('style');s.textContent='footer a,.note a{color:inherit}.row{gap:12px}.row span+span{flex:none;max-width:62%;white-space:normal;text-align:right}.rx{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px}.rx span{flex-basis:100%;font-weight:700;font-size:17px}.rx a{display:inline-flex;align-items:center;justify-content:center;min-height:60px;min-width:150px;padding:0 30px;box-sizing:border-box;border:2px solid #0B2420;border-radius:14px;background:#fff;color:#0B2420;font-weight:800;font-size:20px;text-decoration:none}.rx.m{justify-content:center}#sv .rx{display:none}#sv.rs .rx{display:flex;flex-wrap:nowrap;position:absolute;z-index:3;left:20px;right:20px;bottom:22px;margin:0}#sv.rs .rx span{display:none}#sv.rs .rx a{flex:1;min-width:0;min-height:50px;padding:0 12px;font-size:18px;background:#0E4B41;border-color:#FF8DBB;color:#fff}#sv.rs .btn{bottom:84px}#sv.rs .r{padding-bottom:164px}#sv.rs .z{bottom:160px}#sv.rs .bs{visibility:hidden}@media (max-width:700px){header .btn,.ctas .btn,.bx{display:none!important}}';
document.head.append(s);
const all=[],mk=()=>{const n=document.createElement('div');n.className='rx';n.innerHTML='<span></span><a href="/booking/" target="_blank" rel="noopener">Booking</a><a href="/vrbo/" target="_blank" rel="noopener">Vrbo</a>';all.push(n);return n};
const b=[...document.querySelectorAll('main a.btn,section a.btn')].filter(a=>!a.closest('.ctas,#sv')).pop();if(b){b.classList.add('bx');const n=mk();n.classList.toggle('m',getComputedStyle(b.parentElement).textAlign==='center');b.after(n)}
const d=document.getElementById('sv');if(d){d.querySelector('.btn').after(mk());document.querySelectorAll('[data-st]').forEach(x=>x.addEventListener('click',()=>{const r=x.dataset.st==='res';d.classList.toggle('rs',r);if(r)d.getAnimations({subtree:true}).forEach(a=>a.cancel())}))}
const r=()=>{const h=u(),e=en();all.forEach(n=>{n.firstChild.textContent=e?'You can also book on:':'Reserve também por:';n.querySelectorAll('a').forEach((a,j)=>{a.href=h[j];a.setAttribute('aria-label',(e?'Book on ':'Reserve no ')+a.textContent)})})};
r();new MutationObserver(r).observe(H,{attributes:true,attributeFilter:['lang']});
})();

/* Voltar: barra fixa no topo das paginas internas */
(()=>{
const p=location.pathname;if(p==='/'||p==='/index.html'||p==='/en/'||p==='/en/index.html'||!document.querySelector('header'))return;
const H=document.documentElement,s=document.createElement('style'),a=document.createElement('a');
s.textContent='#vt{position:sticky;top:0;z-index:4;display:flex;align-items:center;min-height:52px;padding:0 max(20px,calc((100% - 1000px)/2));background:#0B2420;color:#F4F6F3;font:800 18px/1.2 "DM Sans",Arial,sans-serif;text-decoration:none}#vt:focus-visible{outline:3px solid #FF8DBB;outline-offset:-3px}html{scroll-padding-top:60px}';
document.head.append(s);a.id='vt';document.querySelector('header').before(a);
const r=()=>{const e=/^en/.test(H.lang);a.href=e?'/en/':'/';a.textContent=e?'‹ Home page':'‹ Página inicial'};
r();new MutationObserver(r).observe(H,{attributes:true,attributeFilter:['lang']});
})();

/* Guias do rodape como botoes */
(()=>{const f=document.querySelector('footer');if(!f)return;const L=[...f.querySelectorAll('a')].filter(a=>/^\/[a-z]|^\/$/.test(a.getAttribute('href'))&&a.closest('p'));if(L.length<3)return;
const p=L[0].closest('p'),s=document.createElement('style');s.textContent='.gl{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.gl a{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;box-sizing:border-box;border:2px solid currentColor;border-radius:14px;font-weight:800;font-size:17px;text-decoration:none!important;color:inherit}';document.head.append(s);
const d=document.createElement('nav');d.className='gl';d.setAttribute('aria-label','Guias');L.filter(a=>a.closest('p')===p).forEach(a=>d.append(a));p.replaceWith(d)})();

/* Galeria do topo: todas as fotos, com filtro por comodo (arquivos em /fotos/) */
(()=>{const p=location.pathname,g0=document.querySelector('.fg');if(!g0||!(p==='/'||p==='/index.html'||p==='/en/'||p==='/en/index.html'))return;
const R=[["sala","Sala","Living room",[["Sala com sofá-cama","Living room with sofa bed"],["Sala e sofá-cama","Living room and sofa bed"],["Sofá-cama aberto","Sofa bed, open"],["Sofá-cama fechado","Sofa bed, closed"],["Mesa com 4 cadeiras","Table with 4 chairs"],["A mesa de perto","The table up close"],["Sala e corredor","Living room and hallway"],["Mesa fechada","Table, closed"],["Sala vista da TV","Living room from the TV"],["Sala à noite","Living room at night"],["Ar-condicionado da sala","Living room A/C"]]],["azul","Quarto azul","Blue bedroom",[["Quarto azul, cama de casal","Blue bedroom, double bed"],["Cama e janela","Bed and window"],["Quarto azul com espelho","Blue bedroom with mirror"],["Quarto azul à noite","Blue bedroom at night"],["Quarto azul e armário","Blue bedroom and wardrobe"],["Smart TV do quarto azul","Smart TV in the blue bedroom"],["Ar-condicionado do quarto azul","Blue bedroom A/C"],["Armário aberto","Open wardrobe"]]],["verde","Quarto verde","Green bedroom",[["Quarto verde, cama de casal","Green bedroom, double bed"],["Cama de frente","Bed, front view"],["Quarto verde","Green bedroom"],["TV e janela","TV and window"],["Visto da janela","Seen from the window"],["Travesseiros","Pillows"],["Bancada","Counter"],["Smart TV do quarto verde","Smart TV in the green bedroom"],["Ar-condicionado do quarto verde","Green bedroom A/C"]]],["trabalho","Quarto com mesa de trabalho","Bedroom with work desk",[["Mesa de trabalho e cama de solteiro","Work desk and single bed"],["Mesa com cadeira gamer","Desk with gaming chair"],["Mesa, TV e ar","Desk, TV and A/C"],["Chaise que vira cama","Chaise that turns into a bed"],["Chaise de perto","Chaise up close"],["Porta de correr","Sliding door"],["À noite","At night"],["Ar-condicionado","A/C"]]],["cozinha","Cozinha","Kitchen",[["Cozinha completa","Full kitchen"],["Bancada","Counter"],["Cozinha e sala","Kitchen and living room"],["Entrada da cozinha","Kitchen entrance"],["Cantinho do café","Coffee corner"],["Cafeteira e chaleira","Coffee maker and kettle"],["Chás","Teas"],["Fogão e coifa","Cooktop and hood"],["Forno","Oven"],["Micro-ondas","Microwave"],["Purificador de água","Water purifier"],["Geladeira de 4 portas","4-door fridge"],["Lava e seca","Washer-dryer"],["Taças e copos","Glasses"],["Panelas","Pots and pans"],["Espremedor e sanduicheira","Juicer and sandwich maker"],["Liquidificador e processador","Blender and food processor"],["Vista verde da janela","Green view from the window"]]],["banheiro","Banheiro","Bathroom",[["Banheiro","Bathroom"],["Box","Shower"],["Chuveiro","Shower head"],["Shampoo e sabonete","Shampoo and soap"],["Pia","Sink"],["Secador e chapinha","Hair dryer and straightener"]]]];
R[3][1]='Quarto de solteiro';R[3][2]='Single bedroom';R[3][3][0]=['Quarto de solteiro com mesa de trabalho','Single bedroom with work desk'];
const F=R.map(r=>r[3].map((f,i)=>['/fotos/'+r[0]+'-'+String(i+1).padStart(2,'0')+'.jpg',f[0],f[1]]));
F[3].unshift(['/fotos/solteiro-01.jpg','Cama de solteiro montada (imagem ilustrativa)','Single bed made up (illustrative image)']);
const O=[0,1,2,3,4,5],T=O.map(i=>F[i][0]).concat(...O.map(i=>F[i].slice(1))),C=[['Todas','All',T],...O.map(i=>[R[i][1],R[i][2],F[i]])];
const H=document.documentElement,en=()=>/^en/.test(H.lang)?1:0,st=document.createElement('style');
st.textContent='.fg{min-width:0}.fg .ch{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-top:12px;padding:3px}.fg .ch::-webkit-scrollbar{display:none}.fg .ch button{flex:none;min-height:44px;padding:0 14px;border:2px solid #F4F6F3;border-radius:12px;background:none;color:#F4F6F3;font:800 16px/1.2 "DM Sans",Arial,sans-serif;cursor:pointer}.fg .ch button[aria-pressed=true]{background:#FF8DBB;border-color:#FF8DBB;color:#0B2420}.fg .ct{min-width:74px;text-align:center;font-weight:800;font-size:17px;color:#F4F6F3}.fg button:focus-visible,#fd button:focus-visible{outline:3px solid #FF8DBB;outline-offset:2px}#fd{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#051411;color:#fff;overflow:hidden}#fd .z{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}#fd figure{margin:0;flex:0 0 100%;height:100%;box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:76px 0 84px}#fd img{max-width:100%;max-height:calc(100% - 40px);width:auto;height:auto;min-height:0;object-fit:contain}#fd figcaption{font-weight:700;font-size:18px;text-align:center;padding:0 16px}#fd button{position:absolute;width:48px;height:48px;border:0;border-radius:50%;background:#F4F6F3;color:#0B2420;font:700 24px/1 Arial,sans-serif;cursor:pointer}#fd .x{top:16px;right:16px}#fd .a{left:16px;bottom:20px}#fd .p{right:16px;bottom:20px}#fd .c{position:absolute;top:28px;left:20px;font-weight:700}';document.head.append(st);
const g=g0.cloneNode(false);g.innerHTML='<div class="tr" tabindex="0" role="group"></div><div class="nv"><button type="button" class="a">‹</button><span class="ct" aria-live="polite"></span><button type="button" class="p">›</button></div><div class="ch"></div>';g0.replaceWith(g);
const d=document.createElement('dialog');d.id='fd';d.innerHTML='<div class="z"></div><span class="c"></span><button type="button" class="x">✕</button><button type="button" class="a">‹</button><button type="button" class="p">›</button>';document.body.append(d);
const tr=g.querySelector('.tr'),ct=g.querySelector('.ct'),ch=g.querySelector('.ch'),z=d.querySelector('.z'),n=d.querySelector('.c');let k=0;
const im=(f,e)=>'<img src="'+f[0]+'" alt="'+f[1+e]+'" loading="lazy" width="1200" height="800">',at=e=>Math.round(e.scrollLeft/(e.clientWidth||1)),L=()=>C[k][2],P=()=>Math.ceil(L().length/3),go=(e,i,m,b)=>e.scrollTo({left:((i+m)%m)*e.clientWidth,behavior:b||'smooth'});
const q=()=>{ct.textContent=(at(tr)+1)+' / '+P()},w=()=>{n.textContent=C[k][en()]+' · '+(at(z)+1)+' / '+L().length};
const abre=i=>{const e=en();z.innerHTML=L().map(f=>'<figure>'+im(f,e)+'<figcaption>'+f[1+e]+'</figcaption></figure>').join('');d.showModal();H.style.overflow='hidden';go(z,i,L().length,'instant');w()};
const dr=v=>{const e=en();tr.setAttribute('aria-label',e?'Photos of the apartment, 3 at a time. Swipe sideways.':'Fotos do apartamento, 3 por vez. Arraste para o lado.');[g.querySelector('.a'),g.querySelector('.p'),d.querySelector('.a'),d.querySelector('.p'),d.querySelector('.x')].forEach((b,i)=>b.setAttribute('aria-label',(e?['Previous photos','Next photos','Previous photo','Next photo','Close']:['Fotos anteriores','Próximas fotos','Foto anterior','Próxima foto','Fechar'])[i]));
ch.innerHTML=C.map((c,i)=>'<button type="button" aria-pressed="'+(i===k)+'">'+c[e]+'</button>').join('');[...ch.children].forEach((b,i)=>b.onclick=()=>{const x=ch.scrollLeft;k=i;dr(1);ch.scrollLeft=x;ch.children[i].focus({preventScroll:true})});
let h='';L().forEach((f,i)=>{h+=(i%3?'':(i?'</div>':'')+'<div class="t3">')+'<button type="button">'+im(f,e)+'</button>'});tr.innerHTML=h+'</div>';tr.querySelectorAll('.t3 button').forEach((b,i)=>b.onclick=()=>abre(i));if(v)tr.scrollTo({left:0,behavior:'instant'});q()};
const t0=new Image;t0.onerror=()=>{C.forEach(c=>{const i=c[2].findIndex(f=>f[0].includes('solteiro-01'));if(i>-1)c[2].splice(i,1)});dr(1)};t0.src='/fotos/solteiro-01.jpg';
tr.addEventListener('scroll',q,{passive:true});tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(tr,at(tr)+(e.key==='ArrowRight'?1:-1),P())}});g.querySelector('.a').onclick=()=>go(tr,at(tr)-1,P());g.querySelector('.p').onclick=()=>go(tr,at(tr)+1,P());
z.addEventListener('scroll',w,{passive:true});d.querySelector('.x').onclick=()=>d.close();d.querySelector('.a').onclick=()=>go(z,at(z)-1,L().length);d.querySelector('.p').onclick=()=>go(z,at(z)+1,L().length);d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(z,at(z)+1,L().length);if(e.key==='ArrowLeft')go(z,at(z)-1,L().length)});d.addEventListener('close',()=>{H.style.overflow=''});
dr();new MutationObserver(()=>dr()).observe(H,{attributes:true,attributeFilter:['lang']})})();

/* Os dois portoes do condominio */
(()=>{const P=document.querySelector('.mp:not(.e)');if(!P)return;const H=document.documentElement,u=document.createElement('ul');u.className='en2';const s=document.createElement('style');s.textContent='.en2{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:10px}.en2 li{background:#fff;color:#0B2420;border-radius:14px;padding:12px 16px;font-size:18px}.en2 b{display:block}';document.head.append(s);P.before(u);
const r=()=>{const e=/^en/.test(H.lang);u.innerHTML=e?'<li><b>🚪 MAIN ENTRANCE</b>Av. Canal do Rio Caçambê, 510 (your Airbnb address)</li><li><b>🥖 Exit through the back gate: Rua Igarapé-Açu</b>Bakery, ice cream and the shops on Estrada dos Bandeirantes</li>':'<li><b>🚪 ENTRADA PRINCIPAL</b>Av. Canal do Rio Caçambê, 510 (endereço do Airbnb)</li><li><b>🥖 Saída pelo portão de trás: Rua Igarapé-Açu</b>Padaria, sorveteria e as lojas da Estrada dos Bandeirantes</li>'};r();new MutationObserver(r).observe(H,{attributes:true,attributeFilter:['lang']})})();

/* Estadia longa: desconto e limpeza; terceiro quarto com o nome certo */
(()=>{document.querySelectorAll('img[alt="Quarto com mesa de trabalho"]').forEach(i=>i.alt='Quarto de solteiro com mesa de trabalho');
if(!location.pathname.startsWith('/estadia-longa'))return;const u=document.querySelector('main ul');if(!u)return;
['Aberto a negociar valores para estadias mais longas','3 semanas ou mais: uma limpeza grátis a cada 15 dias','3 meses: 30% de desconto','2 meses: 28% de desconto','1 mês: 25% de desconto, já aplicado no Airbnb'].forEach(t=>{const l=document.createElement('li');l.textContent=t;u.prepend(l)})})();
