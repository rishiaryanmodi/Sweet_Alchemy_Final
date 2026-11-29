const business={phone:'9876543210',email:'shipra2420j@gmail.com',location:'Noida',hours:'10 am to 7 pm, Monday to Sunday',founderStory:'',pickup:false,shipping:null,tax:null,wrap:35};
const categories=['Signature Chocolates','Crunchy Delights','Fruity Infusions','Gourmet Truffles','Chocolate Gift Boxes','Seasonal Specials'];
const entries=[
['Midnight Velvet','Rich, smooth dark chocolate with a luxurious cocoa finish.',69,'Dark','Cocoa'],
['Silken Milk Bliss','Creamy milk chocolate with a soft, melt-in-your-mouth texture.',49,'Milk','Classic'],
['White Whisper','Delicate white chocolate with a sweet vanilla-inspired finish.',59,'White','Vanilla'],
['Hazelnut Haven','Milk chocolate with roasted hazelnut goodness.',79,'Milk','Hazelnut'],
['Cookies & Cocoa Crunch','Creamy chocolate filled with crunchy chocolate sandwich cookie pieces.',69,'Milk','Cookie'],
['Golden Crunch','Milk chocolate paired with golden butterscotch crunch.',59,'Milk','Butterscotch'],
['Almond Affair','Smooth chocolate with crisp roasted almonds.',79,'Milk','Almond'],
['Pistachio Royale','Creamy chocolate with pistachio pieces and a delicate nutty finish.',99,'Milk','Pistachio'],
['Citrus Noir','Dark chocolate with a vibrant orange twist.',79,'Dark','Orange'],
['Raisin Rhapsody','Milk chocolate studded with sweet dried raisins.',59,'Milk','Raisin'],
['Berry Enchantment','Smooth chocolate with tangy strawberry-inspired flavours.',79,'Milk','Strawberry'],
['Cranberry Kiss','Dark chocolate paired with sweet-tart dried cranberries.',79,'Dark','Cranberry'],
['Salted Caramel Spell','Rich chocolate with buttery caramel and a touch of sea salt.',89,'Milk','Caramel'],
['Mocha Muse','Chocolate with a bold coffee-inspired flavour.',79,'Dark','Coffee'],
['Coconut Cloud','Sweet chocolate with delicate coconut flakes.',69,'White','Coconut'],
['Caramelised Dream','Smooth chocolate with caramelised nut crunch.',89,'Milk','Caramel'],
['The Little Magic Box','A four-piece assorted chocolate sampler.',249,'Assorted','Mixed',4],
['The Sweet Discovery Box','An eight-piece chocolate assortment.',449,'Assorted','Mixed',8],
["The Alchemist’s Selection",'A twelve-piece curated collection.',649,'Assorted','Mixed',12],
['The Grand Indulgence Box','A sixteen-piece premium assortment.',849,'Assorted','Mixed',16],
['Moments of Magic','A playfully curated birthday gift box.',699,'Assorted','Milk',8,['Birthday','Thank you'],['Friend','Family']],
['Love, Wrapped in Chocolate','A romantic collection for two.',899,'Assorted','Dark',12,['Anniversary','Wedding'],['Partner','Friend']],
['The Celebration Edit','An assortment for festive gatherings.',1199,'Assorted','Mixed',16,['Festive','Wedding','Birthday'],['Family','Friend']],
['The Golden Gesture','An elegant gift for clients and colleagues.',1599,'Assorted','Mixed',16,['Corporate','Thank you'],['Colleague','Client']]
];
const products=entries.map(([name,description,price,type,flavour,size=1,occasions=[],recipients=[]],i)=>({
 id:name.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),name,description,price,type,flavour,size,occasions,recipients,category:categories[Math.floor(i/4)],
 img:i>=20?'assets/'+['wrapped','romance','festive','corporate'][i-20]+'.webp':i<16?'assets/flavour-'+String(i+1).padStart(2,'0')+'.webp':i%2?'assets/gift-box.webp':'assets/assortment.webp',
 gallery:i<16?['assets/assortment.webp']:['assets/gift-box.webp','assets/assortment.webp'],ingredients:'Ingredient list awaiting confirmation.',allergens:'Please confirm allergens and cross-contact before ordering.',storage:'Storage guidance will accompany the verified product details.'
}));
const flavours=products.slice(0,16), gifts=products.slice(20);
const money=n=>'₹'+n.toLocaleString('en-IN');
const byId=id=>products.find(p=>p.id===id);

