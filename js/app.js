const $=s=>document.querySelector(s), main=$('#main');
const page=document.body.dataset.page,params=new URLSearchParams(location.search),p=byId(document.body.dataset.product);
function render(){
 if(page==='home')home(main);
 if(page==='shop'||page==='gifts')shop(main,params,page==='gifts');
 if(page==='build-your-box')builder(main);
 if(page==='product')product(main,p);
 if(page==='wishlist')main.innerHTML=head('Your wishlist')+'<div class="wrap">'+(wishes.length?grid(products.filter(item=>wishes.includes(item.id))):'<div class="empty"><p>Save a chocolate with the heart to find it here.</p>'+action('shop.html','Explore chocolates')+'</div>')+'</div>';
 if(['cart','checkout','confirmation'].includes(page))orders(main,page);
 if(page==='contact'){
  const f=document.querySelector('#enquiry');
  const service=params.get('service');
  if([...f.service.options].some(o=>o.value===service))f.service.value=service;
  f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Your '+f.service.value.toLowerCase()+' is ready to preview. This demo has not sent your message.'};
 }
}
render();
for(const button of document.querySelectorAll('[data-wish]')){
 const saved=wishes.includes(button.dataset.wish);
 button.classList.toggle('on',saved);
 button.setAttribute('aria-pressed',String(saved));
 if(!button.querySelector('svg'))button.textContent=saved?'Remove from wishlist':'Save to wishlist';
}
const counter=()=>$('#bagcount').textContent=cart.reduce((s,x)=>s+x.qty,0);counter();window.addEventListener('bagchange',counter);
function addProduct(p,qty=1,recipient='',message=''){add({key:recipient||message?crypto.randomUUID():p.id,id:p.id,name:p.name,price:p.price,img:p.img,details:[recipient,message].filter(Boolean).join(' · ')},qty)}
const buy=$('#buy');if(buy)buy.onsubmit=e=>{e.preventDefault();addProduct(p,+buy.qty.value,buy.recipient?.value,buy.message?.value)};
function showBag(){dialog('<h2>Your shopping bag</h2>'+bagContent(true),true)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('add'in d)addProduct(byId(d.add));else if('wish'in d){const i=wishes.indexOf(d.wish);if(i<0)wishes.push(d.wish);else wishes.splice(i,1);save();if(page==='wishlist')render();document.querySelectorAll('[data-wish="'+d.wish+'"]').forEach(btn=>{btn.classList.toggle('on',i<0);btn.setAttribute('aria-pressed',String(i<0));if(!btn.querySelector('svg'))btn.textContent=i<0?'Remove from wishlist':'Save to wishlist'});toast(i<0?'Saved to your wishlist':'Removed from wishlist')}
 else if('quick'in d){const x=byId(d.quick);dialog(img(x.img,x.name,'modalphoto')+'<small>'+x.category+'</small><h2>'+x.name+'</h2><p>'+x.description+'</p><h3>'+money(x.price)+'</h3><div class="actions"><button class="btn" data-add="'+x.id+'">Add to cart</button>'+action('product-'+x.id+'.html','View details',true)+'</div>')}
 else if('search'in d){dialog('<h2>Search chocolates</h2><label>Product name<input type="search" id="live" autofocus placeholder="Try caramel or pistachio"></label><div id="hits" class="stack"></div>');const search=()=>{const matches=products.filter(x=>x.name.toLowerCase().includes($('#live').value.toLowerCase()));$('#hits').innerHTML=matches.slice(0,6).map(x=>'<a class="hit" href="product-'+x.id+'.html">'+img(x.img,'')+'<span>'+x.name+'</span><b>'+money(x.price)+'</b></a>').join('')||( '<p>No matching chocolates.</p>')};$('#live').oninput=search;search();$('#live').focus()}
 else if('bag'in d)showBag();else if('close'in d)$('#modal').close();else if('remove'in d||'qty'in d){const index=Number(d.remove??d.index);if('remove'in d)cart.splice(index,1);else {cart[index].qty+=+d.qty;if(cart[index].qty<=0)cart.splice(index,1)}save();if(['cart','checkout'].includes(page))render();if($('#modal').open)showBag()}
 else if(b.classList.contains('menubtn')){const open=$('#nav').classList.toggle('open');b.setAttribute('aria-expanded',open);b.setAttribute('aria-label',open?'Close navigation':'Open navigation')}
});
$('#modal').onclick=e=>{if(e.target===$('#modal')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
document.querySelectorAll('.signup').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Email format accepted. Newsletter signup is in demo mode and your address hasn’t been saved.'});
$('#top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});window.onscroll=()=>$('#top').classList.toggle('visible',scrollY>700);
const messages=['Handcrafted with Love, Made to Melt Hearts.','Sweet Moments, Beautifully Wrapped.','Explore Our Signature Chocolate Collection.'];let message=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches){setInterval(()=>$('#announcement').textContent=messages[++message%3],7000);if('IntersectionObserver'in window){const ob=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.add('entered');ob.unobserve(i.target)}}));document.querySelectorAll('main section:not(:first-child)').forEach(el=>ob.observe(el))}if(matchMedia('(pointer:fine)').matches){document.addEventListener('pointerdown',e=>{if(!e.target.closest('main button, main .btn'))return;const dot=document.createElement('i');dot.className='cocoa-dot';dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';document.body.append(dot);setTimeout(()=>dot.remove(),500)})}}

