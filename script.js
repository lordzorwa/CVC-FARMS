const products=[
{id:'pigs',name:'Healthy Pigs',category:'live',type:'Live animals',tag:'Farm ready',price:85000,unit:'from',stock:'Available on order',image:'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=700&h=700&fit=crop'},
{id:'chicken',name:'Live Chickens',category:'live',type:'Live poultry',tag:'Bestseller',price:12000,unit:'from',stock:'Available today',image:'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=700&h=700&fit=crop'},
{id:'turkey',name:'Live Turkeys',category:'live',type:'Live poultry',tag:'Premium',price:35000,unit:'from',stock:'Limited stock',image:'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=700&h=700&fit=crop'},
{id:'fish',name:'Fresh Table Fish',category:'fish',type:'Fresh produce',tag:'Fresh catch',price:9000,unit:'per kg',stock:'Available today',image:'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=700&h=700&fit=crop'},
{id:'frozen-whole',name:'Frozen Whole Chicken',category:'frozen',type:'Frozen foods',tag:'Clean & frozen',price:14500,unit:'per kg',stock:'In cold storage',image:'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=700&h=700&fit=crop'},
{id:'frozen-cuts',name:'Frozen Chicken Cuts',category:'frozen',type:'Frozen foods',tag:'Ready portions',price:18000,unit:'per kg',stock:'In cold storage',image:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=700&h=700&fit=crop'}];

const grid=document.getElementById('productGrid');
const cart=[];
const format=n=>'₦'+n.toLocaleString('en-NG');
function renderProducts(items=products){grid.innerHTML=items.map(p=>`<article class="product-card" data-category="${p.category}"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span><button class="quick-add" data-id="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><small>${p.type}</small><h3>${p.name}</h3><div><strong>${format(p.price)} <small>${p.unit}</small></strong><span class="stock">● ${p.stock}</span></div></div></article>`).join('');}
renderProducts();

const drawer=document.getElementById('cartDrawer'),overlay=document.getElementById('overlay');
function openCart(){drawer.classList.add('open');overlay.classList.add('show');document.body.classList.add('lock')}
function closePanels(){drawer.classList.remove('open');document.getElementById('searchModal').classList.remove('open');overlay.classList.remove('show');document.body.classList.remove('lock')}
document.getElementById('cartBtn').onclick=openCart;document.getElementById('closeCart').onclick=closePanels;overlay.onclick=closePanels;

document.querySelectorAll('.filter').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;renderProducts(f==='all'?products:products.filter(p=>p.category===f))});

document.addEventListener('click',e=>{const btn=e.target.closest('.quick-add');if(btn){addToCart(btn.dataset.id)}});
function addToCart(id){const found=cart.find(i=>i.id===id);if(found)found.qty++;else cart.push({...products.find(p=>p.id===id),qty:1});renderCart();const toast=document.getElementById('toast');toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}
function renderCart(){const items=document.getElementById('cartItems');const count=cart.reduce((n,i)=>n+i.qty,0);document.getElementById('cartCount').textContent=count;const total=cart.reduce((n,i)=>n+i.price*i.qty,0);document.getElementById('cartTotal').textContent=format(total);if(!cart.length){items.innerHTML='<div class="empty-cart"><span>🧺</span><h4>Your bag is empty</h4><p>Add some farm-fresh favourites.</p></div>';return}items.innerHTML=cart.map(i=>`<div class="cart-item"><img src="${i.image}" alt="${i.name}"><div><h4>${i.name}</h4><strong>${format(i.price)}</strong><div class="qty"><button data-action="minus" data-id="${i.id}">−</button><span>${i.qty}</span><button data-action="plus" data-id="${i.id}">+</button></div></div><button class="remove-item" data-action="remove" data-id="${i.id}">Remove</button></div>`).join('')}
document.getElementById('cartItems').onclick=e=>{const b=e.target.closest('button[data-action]');if(!b)return;const item=cart.find(i=>i.id===b.dataset.id);if(!item)return;if(b.dataset.action==='plus')item.qty++;if(b.dataset.action==='minus')item.qty--;if(b.dataset.action==='remove'||item.qty<=0)cart.splice(cart.indexOf(item),1);renderCart()};

const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');menuBtn.onclick=()=>nav.classList.toggle('open');nav.onclick=()=>nav.classList.remove('open');
const searchModal=document.getElementById('searchModal');document.getElementById('searchBtn').onclick=()=>{searchModal.classList.add('open');overlay.classList.add('show');document.body.classList.add('lock');setTimeout(()=>document.getElementById('searchInput').focus(),200)};document.getElementById('closeSearch').onclick=closePanels;
function search(){const q=document.getElementById('searchInput').value.trim().toLowerCase();if(!q)return closePanels();const found=products.filter(p=>(p.name+' '+p.type+' '+p.category).toLowerCase().includes(q));renderProducts(found);closePanels();document.getElementById('products').scrollIntoView({behavior:'smooth'})}document.getElementById('searchGo').onclick=search;document.getElementById('searchInput').onkeydown=e=>{if(e.key==='Enter')search()};

function whatsappMessage(){if(!cart.length)return 'Hello CVC Farms, I would like to place an order.';const lines=cart.map(i=>`• ${i.qty} × ${i.name}`);return `Hello CVC Farms, I would like to order:\n${lines.join('\n')}\nEstimated total: ${document.getElementById('cartTotal').textContent}\nPlease confirm availability.`}
function whatsappUrl(){return 'https://wa.me/?text='+encodeURIComponent(whatsappMessage())}
document.getElementById('whatsappCTA').href=whatsappUrl();document.getElementById('footerWhatsApp').href=whatsappUrl();
cart.length&&renderCart();document.getElementById('checkoutBtn').onclick=()=>{if(!cart.length){document.getElementById('toast').queryContent='';return openCart()}window.open(whatsappUrl(),'_blank','noopener')};

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
window.addEventListener('scroll',()=>document.getElementById('header').classList.toggle('scrolled',scrollY>20));
