function shop(main,params,gifting=false){
 const pool=gifting?gifts:products;
 const field=(label,id,values)=>'<label>'+label+'<select name="'+id+'"><option value="">All</option>'+options(values)+'</select></label>';
 const f=main.querySelector('#filter'),q=main.querySelector('#query'),sort=main.querySelector('#sort');
 if(matchMedia('(max-width:700px)').matches)main.querySelector('.filters').open=false;
 for(const k of ['category','occasion','budget'])if(params.has(k)&&f.elements[k])f.elements[k].value=params.get(k);q.value=params.get('q')||'';
 const update=()=>{const v=Object.fromEntries(new FormData(f));let list=pool.filter(p=>p.name.toLowerCase().includes(q.value.toLowerCase())&&(!v.category||p.category===v.category)&&(!v.flavour||p.flavour===v.flavour)&&(!v.type||p.type===v.type)&&(!v.budget||p.price<=+v.budget)&&(!v.size||p.size===+v.size)&&(!v.occasion||p.occasions.includes(v.occasion))&&(!v.recipient||p.recipients.includes(v.recipient)));if(sort.selectedIndex===1)list.sort((a,b)=>a.price-b.price);if(sort.selectedIndex===2)list.sort((a,b)=>b.price-a.price);if(sort.selectedIndex===3)list.sort((a,b)=>a.name.localeCompare(b.name));main.querySelector('#count').textContent=list.length+' selection'+(list.length===1?'':'s');main.querySelector('#results').innerHTML=list.length?grid(list):'<p class="empty">No matches. Try another flavour or clear the filters.</p>'};
 f.oninput=q.oninput=sort.onchange=update;main.querySelector('#clear').onclick=()=>{q.value='';f.reset();sort.selectedIndex=0;update()};update();
 if(gifting)main.querySelector('#quiz').onclick=()=>{dialog('<h2>Find the perfect gift</h2><form id="quizform">'+field('Occasion','occasion',[...new Set(gifts.flatMap(p=>p.occasions))])+field('Chocolate preference','pref',['Milk','Dark','Mixed'])+field('Budget up to (₹)','budget',[700,1000,1500,2000])+'<button class="btn">Find my gift</button></form><div id="rec" aria-live="polite"></div>');document.querySelector('#quizform').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));const matches=gifts.filter(p=>(!v.budget||p.price<=+v.budget)&&(!v.occasion||p.occasions.includes(v.occasion)));matches.sort((a,b)=>Number(b.flavour===v.pref)-Number(a.flavour===v.pref));document.querySelector('#rec').innerHTML=matches.length?'<h3>Your gift recommendation</h3>'+card(matches[0]):'<p>No gift matches that occasion and budget. Try a different occasion or build your own box.</p>'+action('build-your-box.html','Build a box')}};
}
function product(main,p){
 main.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{main.querySelector('#productimg').src=b.dataset.image;main.querySelector('#productimg').alt=b.querySelector('img').src===new URL(p.img,document.baseURI).href?p.name:'Assortment presentation'});
}

