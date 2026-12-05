const listings = [
  {title:"Appartement standing — Akwa",city:"Douala",type:"Appartement",intent:"louer",price:350000,phone:"237650000001",image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85"},
  {title:"Villa moderne — Bastos",city:"Yaoundé",type:"Maison",intent:"acheter",price:85000000,phone:"237650000002",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"},
  {title:"Terrain titré — Kribi",city:"Kribi",type:"Terrain",intent:"acheter",price:12500000,phone:"237650000003",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85"},
  {title:"Maison familiale — Bonamoussadi",city:"Douala",type:"Maison",intent:"louer",price:500000,phone:"237650000004",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"},
  {title:"Studio meublé — Mvan",city:"Yaoundé",type:"Appartement",intent:"louer",price:180000,phone:"237650000005",image:"https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=900&q=85"},
  {title:"Terrain résidentiel — Centre",city:"Bafoussam",type:"Terrain",intent:"acheter",price:7800000,phone:"237650000006",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"}
];

const translations={
  fr:{navBuy:"Acheter",navRent:"Louer",navLand:"Terrains",publish:"Publier une annonce",eyebrow:"IMMOBILIER AU CAMEROUN",heroTitle:"Trouvez votre prochain chez-vous.",heroSubtitle:"Maisons, appartements et terrains dans les grandes villes du Cameroun.",action:"Je veux",all:"Tous",rent:"Louer",buy:"Acheter",property:"Type de bien",allTypes:"Tous les biens",city:"Ville",allCities:"Toutes les villes",search:"Rechercher",apartments:"Appartements",houses:"Maisons",lands:"Terrains",more:"Voir plus",selection:"NOTRE SÉLECTION",featured:"Annonces à la une",viewAll:"Voir tout",empty:"Aucune annonce ne correspond à votre recherche.",owner:"VOUS ÊTES PROPRIÉTAIRE",ctaTitle:"Votre bien mérite d’être vu.",publishFree:"Publier gratuitement",newListing:"NOUVELLE ANNONCE",publishTitle:"Publier un bien",listingTitle:"Titre",price:"Prix (FCFA)",whatsapp:"WhatsApp",photo:"Lien photo",submitListing:"Publier l’annonce",perMonth:"/ mois"},
  en:{navBuy:"Buy",navRent:"Rent",navLand:"Land",publish:"Post a listing",eyebrow:"REAL ESTATE IN CAMEROON",heroTitle:"Find your next place to call home.",heroSubtitle:"Homes, apartments and land in major Cameroonian cities.",action:"I want to",all:"All",rent:"Rent",buy:"Buy",property:"Property type",allTypes:"All properties",city:"City",allCities:"All cities",search:"Search",apartments:"Apartments",houses:"Houses",lands:"Land",more:"View more",selection:"OUR SELECTION",featured:"Featured listings",viewAll:"View all",empty:"No listing matches your search.",owner:"ARE YOU A PROPERTY OWNER",ctaTitle:"Your property deserves to be seen.",publishFree:"Post for free",newListing:"NEW LISTING",publishTitle:"Post a property",listingTitle:"Title",price:"Price (FCFA)",whatsapp:"WhatsApp",photo:"Photo link",submitListing:"Publish listing",perMonth:"/ month"}
};

let lang="fr";
const cards=document.getElementById("cards"),empty=document.getElementById("empty");
const formatPrice=n=>new Intl.NumberFormat(lang==="fr"?"fr-CM":"en-CM").format(n)+" FCFA";

function render(items){
  cards.innerHTML="";
  items.forEach(x=>{
    const rental=x.intent===translations.fr.rent||x.intent===translations.en.rent||x.intent==="louer";
    const el=document.createElement("article");
    el.className="card";
    el.innerHTML=`<img class="cardImg" src="${x.image||"https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85"}" alt="${x.title}" loading="lazy"><div class="cardBody"><div class="cardMeta"><span class="tag">${rental?(lang==="fr"?"À louer":"For rent"):(lang==="fr"?"À vendre":"For sale")}</span><span class="location">${x.city}</span></div><h3>${x.title}</h3><span class="price">${formatPrice(x.price)}</span>${rental?`<small>${lang==="fr"?translations.fr.perMonth:translations.en.perMonth}</small>`:""}<a class="whatsapp" href="https://wa.me/${String(x.phone).replace(/[^0-9]/g,"")}" target="_blank" rel="noopener">WhatsApp</a></div>`;
    cards.appendChild(el);
  });
  empty.hidden=items.length>0;
}

function applyFilters(){
  const intent=document.getElementById("intent").value,type=document.getElementById("type").value,city=document.getElementById("city").value;
  render(listings.filter(x=>(intent==="all"||x.intent===intent)&&(type==="all"||x.type===type)&&(city==="all"||x.city===city)));
  document.getElementById("annonces").scrollIntoView({behavior:"smooth"});
}

document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();applyFilters();});
document.querySelectorAll("[data-filter-type]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("type").value=b.dataset.filterType;applyFilters();}));
document.getElementById("resetBtn").addEventListener("click",()=>render(listings));

const modal=document.getElementById("publishModal");
document.querySelectorAll("#publishHeader,#publishCta").forEach(b=>b.addEventListener("click",()=>modal.showModal()));
document.getElementById("closeModal").addEventListener("click",()=>modal.close());

document.getElementById("publishForm").addEventListener("submit",e=>{
  e.preventDefault();
  listings.unshift({title:document.getElementById("listingTitle").value,city:document.getElementById("listingCity").value,type:document.getElementById("listingType").value,intent:document.getElementById("listingIntent").value,price:Number(document.getElementById("listingPrice").value),phone:document.getElementById("listingPhone").value,image:document.getElementById("listingImage").value||null});
  render(listings);
  e.currentTarget.reset();
  modal.close();
  document.getElementById("annonces").scrollIntoView({behavior:"smooth"});
});

document.getElementById("langBtn").addEventListener("click",()=>{
  lang=lang==="fr"?"en":"fr";
  document.documentElement.lang=lang;
  document.getElementById("langBtn").textContent=lang.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]) el.textContent=translations[lang][key];
  });
  render(listings);
});

render(listings);
