// -------- Demo product data (ko'proq soatlar) --------
const PRODUCTS = [
  // brand, name, category, movement, price, rating, stock, isNew, isSale, water, glass, case, colors, sizes, straps, img
  p("Aurum","Aurum Chrono 42","Luxury","Automatic",1850,4.8,true,true,false,"10 ATM","Sapphire","Steel",["Black","Silver","Gold"],["40mm","42mm"],["Bracelet","Leather"],"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=60"),
  p("Aurum","Aurum Classic 38","Classic","Quartz",620,4.5,true,false,true,"5 ATM","Mineral","Steel",["Silver","Gold"],["38mm","40mm"],["Leather","Mesh"],"https://images.unsplash.com/photo-1518544887879-3c07eacdcf4b?auto=format&fit=crop&w=1200&q=60"),
  p("Chronos","Chronos Diver 44","Sport","Automatic",1320,4.7,true,false,false,"20 ATM","Sapphire","Steel",["Black","Blue"],["42mm","44mm"],["Bracelet","Rubber"],"https://images.unsplash.com/photo-1511370235399-1802cae1d32f?auto=format&fit=crop&w=1200&q=60"),
  p("Nord","Nord Minimal 40","Classic","Quartz",340,4.2,true,true,true,"3 ATM","Mineral","Steel",["Black","Silver"],["40mm"],["Leather","Nato"],"https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=1200&q=60"),
  p("Vanta","Vanta Smart Neo","Smart","Smart",520,4.4,true,true,false,"5 ATM","Gorilla Glass","Aluminium",["Black","Silver"],["41mm","45mm"],["Sport Band","Leather"],"https://images.unsplash.com/photo-1553545204-4f7d339aa06a?auto=format&fit=crop&w=1200&q=60"),
  p("Chronos","Chronos GMT 41","Luxury","Automatic",2100,4.9,false,false,false,"10 ATM","Sapphire","Steel",["Black","Green"],["41mm"],["Bracelet"],"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1200&q=60"),
  p("Nord","Nord Field 39","Sport","Quartz",290,4.1,true,false,false,"10 ATM","Mineral","Steel",["Black","Khaki"],["39mm"],["Nato","Leather"],"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=60"),
  p("Aurum","Aurum Dress 36","Classic","Quartz",480,4.3,true,false,false,"3 ATM","Mineral","Steel",["Silver","Rose Gold"],["36mm","38mm"],["Leather"],"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=60"),
  p("Vanta","Vanta Sport Pulse","Smart","Smart",399,4.0,true,false,true,"5 ATM","Gorilla Glass","Aluminium",["Black","Red"],["45mm"],["Sport Band"],"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=60"),
  p("Chronos","Chronos Pilot 43","Sport","Automatic",980,4.4,true,true,false,"10 ATM","Sapphire","Steel",["Black","Blue"],["43mm"],["Leather","Bracelet"],"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=60"),
  p("Nord","Nord Skeleton 42","Luxury","Automatic",1550,4.6,true,false,false,"5 ATM","Sapphire","Steel",["Black","Silver"],["42mm"],["Bracelet","Leather"],"https://images.unsplash.com/photo-1520975693415-35a1e7c1b319?auto=format&fit=crop&w=1200&q=60"),
  p("Vanta","Vanta Elegance 40","Classic","Quartz",360,4.2,true,false,false,"3 ATM","Mineral","Steel",["Gold","Silver"],["40mm"],["Mesh","Leather"],"https://images.unsplash.com/photo-1524594237081-7b1f03f4f1c8?auto=format&fit=crop&w=1200&q=60"),
  p("Aurum","Aurum Ocean 44","Sport","Automatic",1450,4.7,true,false,true,"20 ATM","Sapphire","Steel",["Black","Blue","Silver"],["44mm"],["Bracelet","Rubber"],"https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1200&q=60"),
  p("Chronos","Chronos Heritage 38","Classic","Quartz",410,4.0,true,false,false,"5 ATM","Mineral","Steel",["Silver","Black"],["38mm"],["Leather"],"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1200&q=60"),
  p("Nord","Nord Night 41","Luxury","Automatic",1750,4.6,true,true,false,"10 ATM","Sapphire","Steel",["Black"],["41mm"],["Bracelet"],"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=60"),
  p("Vanta","Vanta Active 45","Sport","Quartz",260,3.9,true,false,false,"10 ATM","Mineral","Steel",["Black","Orange"],["45mm"],["Rubber"],"https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=60"),
  p("Aurum","Aurum Moonphase 41","Luxury","Automatic",2400,4.9,true,false,false,"5 ATM","Sapphire","Steel",["Silver","Blue"],["41mm"],["Leather"],"https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=1200&q=60"),
  p("Chronos","Chronos Carbon 44","Sport","Quartz",780,4.3,true,true,true,"10 ATM","Sapphire","Carbon",["Black","Red"],["44mm"],["Rubber"],"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=60")
];

function p(brand,name,category,movement,price,rating,inStock,isNew,isSale,water,glass,cas,colors,sizes,straps,img){
  return {
    id: slug(`${brand}-${name}`),
    brand, name, category, movement, price, rating,
    inStock, isNew, isSale,
    water, glass, case: cas,
    colors, sizes, straps,
    img,
    addedAt: Date.now() - Math.floor(Math.random()*1000*60*60*24*120) // random last 120 days
  };
}

function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''); }

// -------- State --------
let state = {
  q: "",
  cats: new Set(),
  brands: new Set(),
  moves: new Set(),
  priceMax: 3000,
  onlyInStock: false,
  onlyNew: false,
  onlySale: false,
  sortBy: "recommended",
  selectedId: null
};

let cart = new Map();     // id -> qty
let wishlist = new Set(); // id

// -------- DOM --------
const grid = document.getElementById("grid");
const resultCount = document.getElementById("resultCount");

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

const priceMax = document.getElementById("priceMax");
const priceMaxLabel = document.getElementById("priceMaxLabel");

const sortBy = document.getElementById("sortBy");

const resetFilters = document.getElementById("resetFilters");
const onlyInStock = document.getElementById("onlyInStock");
const onlyNew = document.getElementById("onlyNew");
const onlySale = document.getElementById("onlySale");

const scrollToProducts = document.getElementById("scrollToProducts");

// modal
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");
const modalX = document.getElementById("modalX");

const mImg = document.getElementById("mImg");
const mBadges = document.getElementById("mBadges");
const mBrand = document.getElementById("mBrand");
const mName = document.getElementById("mName");
const mPrice = document.getElementById("mPrice");
const mFinance = document.getElementById("mFinance");
const mDesc = document.getElementById("mDesc");
const mColor = document.getElementById("mColor");
const mSize = document.getElementById("mSize");
const mStrap = document.getElementById("mStrap");
const mMove = document.getElementById("mMove");
const mWater = document.getElementById("mWater");
const mGlass = document.getElementById("mGlass");
const mCase = document.getElementById("mCase");
const mStock = document.getElementById("mStock");
const mAddCart = document.getElementById("mAddCart");
const mWishBtn = document.getElementById("mWishBtn");
const mCopy = document.getElementById("mCopy");

// drawers
const cartDrawer = document.getElementById("cartDrawer");
const wishDrawer = document.getElementById("wishDrawer");
const openCartBtn = document.getElementById("openCart");
const openWishBtn = document.getElementById("openWishlist");
const cartList = document.getElementById("cartList");
const wishList = document.getElementById("wishList");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearWishBtn = document.getElementById("clearWish");

// -------- Helpers --------
function money(n){ return `$${Number(n).toLocaleString()}`; }
function monthly(price){ return (price / 36).toFixed(2); } // demo finance

function getSelected(){
  return PRODUCTS.find(x => x.id === state.selectedId) || null;
}

function setCountBadges(){
  cartCount.textContent = String([...cart.values()].reduce((a,b)=>a+b,0));
  wishCount.textContent = String(wishlist.size);
}

function chip(text){ return `<span class="chip">${escapeHtml(text)}</span>`; }
function badge(text){ return `<span class="badge">${escapeHtml(text)}</span>`; }

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

// -------- Filtering/sorting --------
function applyFilters(items){
  let out = items;

  // search
  if(state.q.trim()){
    const q = state.q.toLowerCase();
    out = out.filter(x =>
      (x.brand + " " + x.name).toLowerCase().includes(q) ||
      x.category.toLowerCase().includes(q) ||
      x.movement.toLowerCase().includes(q)
    );
  }

  // sets
  if(state.cats.size) out = out.filter(x => state.cats.has(x.category));
  if(state.brands.size) out = out.filter(x => state.brands.has(x.brand));
  if(state.moves.size) out = out.filter(x => state.moves.has(x.movement));

  // price
  out = out.filter(x => x.price <= state.priceMax);

  // toggles
  if(state.onlyInStock) out = out.filter(x => x.inStock);
  if(state.onlyNew) out = out.filter(x => x.isNew);
  if(state.onlySale) out = out.filter(x => x.isSale);

  // sort
  out = [...out];
  switch(state.sortBy){
    case "priceLow": out.sort((a,b)=>a.price-b.price); break;
    case "priceHigh": out.sort((a,b)=>b.price-a.price); break;
    case "nameAZ": out.sort((a,b)=>(a.name.localeCompare(b.name))); break;
    case "nameZA": out.sort((a,b)=>(b.name.localeCompare(a.name))); break;
    case "latest": out.sort((a,b)=>b.addedAt-a.addedAt); break;
    case "recommended":
    default:
      // recommended: rating desc then new desc
      out.sort((a,b)=> (b.rating-a.rating) || ((b.isNew?1:0)-(a.isNew?1:0)));
  }

  return out;
}

// -------- Render grid --------
function render(){
  const items = applyFilters(PRODUCTS);
  resultCount.textContent = `${items.length} products`;

  grid.innerHTML = items.map(x => {
    const badges = [
      x.isNew ? "New Arrival" : null,
      x.isSale ? "Sale" : null,
      !x.inStock ? "Out of stock" : null
    ].filter(Boolean);

    const wishOn = wishlist.has(x.id) ? "on" : "";
    const financeText = `From $${monthly(x.price)}/mo (demo)`;

    return `
      <article class="card" data-id="${x.id}">
        <img class="card__img" src="${x.img}" alt="${escapeHtml(x.name)}" loading="lazy" />
        <div class="card__body">
          <div class="kicker">${escapeHtml(x.brand)} • ${escapeHtml(x.category)}</div>
          <div class="card__title">${escapeHtml(x.name)}</div>

          <div class="card__row">
            <div>
              <div class="price">${money(x.price)}</div>
              <div class="finance">${financeText}</div>
            </div>
            <button class="heart ${wishOn}" data-wish="${x.id}" title="Wishlist">❤</button>
          </div>

          <div class="chips">
            ${badges.map(chip).join("")}
            ${chip(x.movement)}
            ${chip(x.water)}
          </div>
        </div>
      </article>
    `;
  }).join("");

  // events for cards
  grid.querySelectorAll(".card").forEach(card=>{
    card.addEventListener("click", (e)=>{
      // if click wishlist button inside card -> don't open modal
      if(e.target && e.target.matches("[data-wish]")) return;
      openModal(card.dataset.id);
    });
  });

  // wishlist toggle buttons
  grid.querySelectorAll("[data-wish]").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.stopPropagation();
      const id = btn.dataset.wish;
      toggleWish(id);
      render(); // refresh hearts
    });
  });

  setCountBadges();
}

// -------- Modal (quick view) --------
function openModal(id){
  state.selectedId = id;
  const x = getSelected();
  if(!x) return;

  mImg.src = x.img;
  mBadges.innerHTML = [
    x.isNew ? badge("New Arrival") : "",
    x.isSale ? badge("Sale") : "",
    !x.inStock ? badge("Out of stock") : ""
  ].join("");

  mBrand.textContent = `${x.brand} • ${x.category}`;
  mName.textContent = x.name;
  mPrice.textContent = money(x.price);
  mFinance.textContent = `From $${monthly(x.price)}/mo (demo finance)`;
  mDesc.textContent = `Premium dizayn: ${x.case} case, ${x.glass} glass va ${x.water} water resistance.`;

  fillSelect(mColor, x.colors);
  fillSelect(mSize, x.sizes);
  fillSelect(mStrap, x.straps);

  mMove.textContent = x.movement;
  mWater.textContent = x.water;
  mGlass.textContent = x.glass;
  mCase.textContent = x.case;
  mStock.textContent = x.inStock ? "In stock" : "Out of stock";

  mWishBtn.textContent = wishlist.has(x.id) ? "❤ Saved" : "❤ Save";
  mWishBtn.classList.toggle("on", wishlist.has(x.id));

  mAddCart.textContent = x.inStock ? "Add to bag" : "Notify me (demo)";
  mAddCart.disabled = false;

  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}

function fillSelect(sel, arr){
  sel.innerHTML = arr.map(v => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
}

// -------- Wishlist / Cart --------
function toggleWish(id){
  if(wishlist.has(id)) wishlist.delete(id);
  else wishlist.add(id);
  setCountBadges();
  renderWishDrawer();
}

function addToCart(id, qty=1){
  cart.set(id, (cart.get(id) || 0) + qty);
  setCountBadges();
  renderCartDrawer();
}

function changeQty(id, delta){
  const cur = cart.get(id) || 0;
  const next = cur + delta;
  if(next <= 0) cart.delete(id);
  else cart.set(id, next);
  setCountBadges();
  renderCartDrawer();
}

function renderCartDrawer(){
  const items = [...cart.entries()].map(([id,qty])=>{
    const x = PRODUCTS.find(p=>p.id===id);
    if(!x) return "";
    return `
      <div class="item">
        <img src="${x.img}" alt="${escapeHtml(x.name)}" />
        <div>
          <h4>${escapeHtml(x.name)}</h4>
          <div class="muted">${escapeHtml(x.brand)} • ${money(x.price)}</div>
          <div class="itemActions">
            <div class="qty">
              <button data-q="-1" data-id="${id}">−</button>
              <b>${qty}</b>
              <button data-q="1" data-id="${id}">+</button>
            </div>
            <button class="link" data-rm="${id}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  cartList.innerHTML = items || `<div class="muted">Bag is empty.</div>`;

  const total = [...cart.entries()].reduce((sum,[id,qty])=>{
    const x = PRODUCTS.find(p=>p.id===id);
    return sum + (x ? x.price*qty : 0);
  },0);
  cartTotal.textContent = money(total);

  cartList.querySelectorAll("[data-q]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      changeQty(btn.dataset.id, Number(btn.dataset.q));
    });
  });
  cartList.querySelectorAll("[data-rm]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      cart.delete(btn.dataset.rm);
      setCountBadges();
      renderCartDrawer();
    });
  });
}

function renderWishDrawer(){
  const items = [...wishlist].map(id=>{
    const x = PRODUCTS.find(p=>p.id===id);
    if(!x) return "";
    return `
      <div class="item">
        <img src="${x.img}" alt="${escapeHtml(x.name)}" />
        <div>
          <h4>${escapeHtml(x.name)}</h4>
          <div class="muted">${escapeHtml(x.brand)} • ${money(x.price)}</div>
          <div class="itemActions">
            <button class="btn btn--ghost" data-open="${id}">Quick view</button>
            <button class="link" data-unwish="${id}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  wishList.innerHTML = items || `<div class="muted">Wishlist is empty.</div>`;

  wishList.querySelectorAll("[data-open]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      openModal(btn.dataset.open);
    });
  });
  wishList.querySelectorAll("[data-unwish]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      wishlist.delete(btn.dataset.unwish);
      setCountBadges();
      renderWishDrawer();
      render();
    });
  });
}

// -------- Drawer open/close --------
function openDrawer(which){
  const el = which === "cart" ? cartDrawer : wishDrawer;
  el.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeDrawer(which){
  const el = which === "cart" ? cartDrawer : wishDrawer;
  el.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close]").forEach(el=>{
  el.addEventListener("click", ()=>{
    const which = el.dataset.close;
    closeDrawer(which);
  });
});

// -------- Events --------
// search
searchInput.addEventListener("input", ()=>{
  state.q = searchInput.value;
  render();
});
clearSearch.addEventListener("click", ()=>{
  searchInput.value = "";
  state.q = "";
  render();
});

// price range
priceMax.addEventListener("input", ()=>{
  state.priceMax = Number(priceMax.value);
  priceMaxLabel.textContent = money(state.priceMax);
  render();
});

// sort
sortBy.addEventListener("change", ()=>{
  state.sortBy = sortBy.value;
  render();
});

// toggle filters checkboxes
document.querySelectorAll(".f-cat").forEach(cb=>{
  cb.addEventListener("change", ()=>{
    cb.checked ? state.cats.add(cb.value) : state.cats.delete(cb.value);
    render();
  });
});
document.querySelectorAll(".f-brand").forEach(cb=>{
  cb.addEventListener("change", ()=>{
    cb.checked ? state.brands.add(cb.value) : state.brands.delete(cb.value);
    render();
  });
});
document.querySelectorAll(".f-move").forEach(cb=>{
  cb.addEventListener("change", ()=>{
    cb.checked ? state.moves.add(cb.value) : state.moves.delete(cb.value);
    render();
  });
});

onlyInStock.addEventListener("change", ()=>{ state.onlyInStock = onlyInStock.checked; render(); });
onlyNew.addEventListener("change", ()=>{ state.onlyNew = onlyNew.checked; render(); });
onlySale.addEventListener("change", ()=>{ state.onlySale = onlySale.checked; render(); });

// reset
resetFilters.addEventListener("click", ()=>{
  state.cats.clear(); state.brands.clear(); state.moves.clear();
  state.priceMax = 3000;
  state.onlyInStock = state.onlyNew = state.onlySale = false;
  state.q = "";
  searchInput.value = "";
  priceMax.value = "3000";
  priceMaxLabel.textContent = "$3000";
  onlyInStock.checked = onlyNew.checked = onlySale.checked = false;
  document.querySelectorAll(".f-cat,.f-brand,.f-move").forEach(cb=> cb.checked=false);
  sortBy.value = "recommended";
  state.sortBy = "recommended";
  render();
});

scrollToProducts.addEventListener("click", ()=>{
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
});

// modal close
modalClose.addEventListener("click", closeModal);
modalX.addEventListener("click", closeModal);
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape"){
    if(modal.getAttribute("aria-hidden")==="false") closeModal();
    if(cartDrawer.getAttribute("aria-hidden")==="false") closeDrawer("cart");
    if(wishDrawer.getAttribute("aria-hidden")==="false") closeDrawer("wish");
  }
});

// modal actions
mAddCart.addEventListener("click", ()=>{
  const x = getSelected();
  if(!x) return;
  if(x.inStock){
    addToCart(x.id, 1);
    openDrawer("cart");
  } else {
    alert("Out of stock (demo) — notify feature qo‘shish mumkin.");
  }
});
mWishBtn.addEventListener("click", ()=>{
  const x = getSelected();
  if(!x) return;
  toggleWish(x.id);
  mWishBtn.textContent = wishlist.has(x.id) ? "❤ Saved" : "❤ Save";
  mWishBtn.classList.toggle("on", wishlist.has(x.id));
  render();
});
mCopy.addEventListener("click", async ()=>{
  const x = getSelected();
  if(!x) return;
  const text =
`${x.brand} — ${x.name}
Price: ${money(x.price)} (demo finance: $${monthly(x.price)}/mo)
Movement: ${x.movement}
Water: ${x.water}
Glass: ${x.glass}
Case: ${x.case}`;
  try{
    await navigator.clipboard.writeText(text);
    alert("Copied!");
  }catch{
    alert(text);
  }
});

// drawer open buttons
openCartBtn.addEventListener("click", ()=>{
  renderCartDrawer();
  openDrawer("cart");
});
openWishBtn.addEventListener("click", ()=>{
  renderWishDrawer();
  openDrawer("wish");
});

// checkout
checkoutBtn.addEventListener("click", ()=>{
  alert("Checkout — demo. Agar xohlasangiz buyurtma formasi + telegram/email integratsiya qilamiz.");
});

// clear wishlist
clearWishBtn.addEventListener("click", ()=>{
  wishlist.clear();
  setCountBadges();
  renderWishDrawer();
  render();
});

// initial
priceMaxLabel.textContent = money(state.priceMax);
renderCartDrawer();
renderWishDrawer();
render();
