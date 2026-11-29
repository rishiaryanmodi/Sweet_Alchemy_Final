const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{return JSON.parse(localStorage.getItem('sa-'+key))??fallback}catch{return fallback}}
const cart=read('cart',[]), wishes=read('wishes',[]);
const save=()=>{localStorage.setItem('sa-cart',JSON.stringify(cart));localStorage.setItem('sa-wishes',JSON.stringify(wishes));window.dispatchEvent(new Event('bagchange'))};
const sum=()=>cart.reduce((s,p)=>s+p.qty*p.price,0);
const paths={heart:'<path d="M20.8 4.8a5.6 5.6 0 0 0-8 0l-.8.8-.8-.8a5.6 5.6 0 0 0-8 8L12 21l8.8-8.2a5.6 5.6 0 0 0 0-8z"/>',bag:'<path d="M4.5 7.5h15l1 13h-17zM8 8V6a4 4 0 0 1 8 0v2"/>',search:'<circle cx="10.5" cy="10.5" r="6.6"/><path d="m16 16 5 5"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S4 9 6 4c2-3 6 4 6 4s4-7 6-4c2 5-6 4-6 4z"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',spark:'<path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z"/>',leaf:'<path d="M4 20C0 9 8 3 21 3c0 13-8 20-17 17zm0 0 12-12"/>',flower:'<path d="M12 9c-8-12-13 1-4 3-11 3-3 14 4 3 6 11 15 0 4-3 10-3 3-15-4-3z"/>'};
const icon=(name)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
const img=(src,alt,cls='')=>'<img loading="lazy" class="'+cls+'" src="'+esc(src)+'" alt="'+esc(alt)+'">';
const action=(href,label,secondary=false)=>'<a class="btn '+(secondary?'secondary':'')+'" href="'+href+'">'+label+' '+icon('arrow')+'</a>';
const eyebrow=t=>'<div class="eyebrow"><i></i>'+t+'</div>';
const head=(title,intro='')=>'<div class="pagehead">'+eyebrow('Sweet Alchemy')+'<h1>'+title+'</h1>'+(intro?'<p>'+intro+'</p>':'')+'</div>';
const card=p=>`<article class="card"><div class="card-photo"><a href="product-${p.id}.html">${img(p.img,p.name+' · illustrative chocolate photograph')}</a><button class="heart ${wishes.includes(p.id)?'on':''}" data-wish="${p.id}" aria-label="Save ${esc(p.name)}" aria-pressed="${wishes.includes(p.id)}">${icon('heart')}</button><button class="quick" data-quick="${p.id}">Quick view</button></div><small>${p.category}</small><div class="card-line"><h3><a href="product-${p.id}.html">${p.name}</a></h3><b>${money(p.price)}</b></div><p>${p.description}</p><button class="textbtn" data-add="${p.id}">Add to cart ＋</button></article>`;
const grid=items=>'<div class="grid">'+items.map(card).join('')+'</div>';
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2400)}
function add(item,qty=1){const match=cart.find(x=>x.key===item.key);if(match)match.qty+=qty;else cart.push({...item,qty});save();toast('Added to your bag')}
const options=arr=>arr.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
function dialog(content,drawer=false){const d=document.querySelector('#modal');d.className=drawer?'drawer':'';d.innerHTML='<button class="close" aria-label="Close" data-close>×</button>'+content;if(!d.open)d.showModal()}

