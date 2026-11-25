// 3 Tayaqsha · негізгі код. Мәзір: data/menu.js, баптаулар: data/content.js
var WA = SITE.wa, DELIVERY = SITE.delivery, PHOTOS = SITE.photos, PROMOS = SITE.promos, REVIEWS = SITE.reviews;
var MENU = [], MENU_STATE = "loading";
var T = {
 kk:{nav_home:"Басты бет",nav_menu:"Мәзір",nav_promo:"Акциялар",nav_about:"Біз туралы",nav_contact:"Байланыс",
  eyebrow:"Семей · Суши және пицца",drag_hint:"Сүйреп айналдырыңыз · басып көріңіз",
  h1:"Суши мен пицца.<br><span class=\"u\">Үйіңе дейін.</span>",
  lead:"Сеттер, роллдар және пицца. Тапсырыс бергеннен кейін дайындап, ыстықтай жеткіземіз.",
  btn_menu:"Менюді көру",btn_order:"Тапсырыс беру",chip_wait:"сағат күту",chip_del:"жеткізу",
  menu_h:"Мәзір",menu_sub:"Сет таңдаңыз, себетке қосыңыз, тапсырыс WhatsApp-қа жіберіледі.",
  example:"Мысал: сеттер мен бағалар нақтыланады",
  cat_all:"Барлығы",cat_t1:"6 000 ₸ дейін",cat_t2:"6 000–6 999 ₸",cat_t3:"7 000 ₸ және жоғары",ph_search:"Іздеу: сет атауы",loading:"Мәзір жүктелуде…",err:"Мәзірді жүктеу мүмкін болмады. WhatsApp арқылы тапсырыс беріңіз.",sort_def:"Әдепкі тәртіп",sort_asc:"Арзаннан қымбатқа",sort_desc:"Қымбаттан арзанға",none:"Ештеңе табылмады. Басқа сөзбен іздеп көріңіз.",
  add:"Себетке",pick:"Ұсынамыз",tagS:"Сет",tagP:"Пицца",
  promo_h:"Акциялар",promo_empty_t:"Акциялар Instagram-да",promo_empty:"Жаңа ұсыныстар мен жеңілдіктер парақшамызда жарияланады.",promo_btn:"Instagram-ға өту",
  about_h:"Біз туралы",about_p:"3 Tayaqsha — Семейдегі суши мен пицца кафесі. Тапсырысты алған соң дайындап, үйіңізге жеткіземіз. Тапсырыс WhatsApp арқылы қабылданады.",
  f_wait:"Күту уақыты",f_wait_v:"1,5–2 сағат",f_del:"Жеткізу",f_hours:"Жұмыс уақыты",f_order:"Тапсырыс",f_order_v:"WhatsApp немесе қоңырау",f_addr:"Мекенжай",
  rev_h:"Пікірлер",rev_empty_t:"Алғашқы пікір сіздікі болсын",rev_empty:"Тапсырыс алған соң WhatsApp-қа бір-екі сөз жазыңыз. Біз оны осында жариялаймыз.",rev_btn:"Пікір жазу",
  contact_h:"Байланыс",c_phone:"Телефон",c_addr:"Мекенжай",c_hours:"Жұмыс уақыты",c_del:"Жеткізу",
  addr:"Жамбыл к-сі, 9. «Турист» қонақ үйінің қасында, Kaspi Red бар ғимарат",deldesc:"500 ₸ · күту 1,5–2 сағат",
  foot:"Суши · Пицца · Жеткізу",
  cart_h:"Себет",more:"Құрамын көру",comp:"Сеттің құрамы",close:"Жабу",newb:"Жаңа",pay:"Төлем тәсілі",pay_cash:"Қолма-қол ақша",pay_kaspi:"Kaspi аударым",delnote:"Жеткізу 500 ₸. Төлемді тапсырысты алғанда курьерге бересіз.",m_pay:"Төлем",photonote:"Суреттер әр сеттің құрамына қарай салынған: роллдар, пицца, қанаттар саны дәл. Сетті басып, ішінде не барын көріңіз.",bar_open:"Ашу →",food:"Тағам",delivery:"Жеткізу",total:"Барлығы",
  name:"Атыңыз",address:"Мекенжай (көше, үй, пәтер)",comment:"Түсініктеме (міндетті емес)",send:"WhatsApp-қа жіберу",
  remember:"Атыңыз бен мекенжайыңыз осы құрылғыда сақталады. Келесі жолы тапсырыс бір-ақ басумен.",
  empty:"Себет бос",empty_b:"Мәзірге өту",need:"Мәзірден сет таңдап, атыңыз бен мекенжайыңызды жазыңыз.",ready:"WhatsApp ашылады, хабарламаны жіберіңіз.",
  dec:"Азайту",inc:"Қосу",bar:"Себет",
  m_hello:"Сәлеметсіз бе! Тапсырыс бергім келеді.",m_name:"Аты",m_addr:"Мекенжай",m_order:"Тапсырыс",m_food:"Тағам",m_del:"Жеткізу",m_tot:"Барлығы",m_com:"Түсініктеме",
  m_rev:"Сәлеметсіз бе! 3 Таяқша туралы пікірім: "},
 ru:{nav_home:"Главная",nav_menu:"Меню",nav_promo:"Акции",nav_about:"О нас",nav_contact:"Контакты",
  eyebrow:"Семей · Суши и пицца",drag_hint:"Крутите · нажмите на табак",
  h1:"Суши и пицца.<br><span class=\"u\">Прямо к вам домой.</span>",
  lead:"Сеты, роллы и пицца. Готовим после заказа и привозим горячим.",
  btn_menu:"Смотреть меню",btn_order:"Сделать заказ",chip_wait:"часа ожидание",chip_del:"доставка",
  menu_h:"Меню",menu_sub:"Выберите сет, добавьте в корзину, заказ уйдёт в WhatsApp.",
  example:"Пример: сеты и цены уточняются",
  cat_all:"Все",cat_t1:"До 6 000 ₸",cat_t2:"6 000–6 999 ₸",cat_t3:"От 7 000 ₸",ph_search:"Поиск: название сета",loading:"Меню загружается…",err:"Не удалось загрузить меню. Закажите через WhatsApp.",sort_def:"По умолчанию",sort_asc:"Сначала дешевле",sort_desc:"Сначала дороже",none:"Ничего не найдено. Попробуйте другое слово.",
  add:"В корзину",pick:"Рекомендуем",tagS:"Сет",tagP:"Пицца",
  promo_h:"Акции",promo_empty_t:"Акции в Instagram",promo_empty:"Новые предложения и скидки публикуем на нашей странице.",promo_btn:"Перейти в Instagram",
  about_h:"О нас",about_p:"3 Tayaqsha — кафе суши и пиццы в Семее. Готовим после заказа и привозим домой. Заказы принимаем через WhatsApp.",
  f_wait:"Время ожидания",f_wait_v:"1,5–2 часа",f_del:"Доставка",f_hours:"Часы работы",f_order:"Заказ",f_order_v:"WhatsApp или звонок",f_addr:"Адрес",
  rev_h:"Отзывы",rev_empty_t:"Первый отзыв может быть вашим",rev_empty:"После заказа напишите пару слов в WhatsApp. Мы опубликуем его здесь.",rev_btn:"Написать отзыв",
  contact_h:"Контакты",c_phone:"Телефон",c_addr:"Адрес",c_hours:"Часы работы",c_del:"Доставка",
  addr:"ул. Жамбыла, 9. Рядом с гостиницей «Турист», в здании с Kaspi Red",deldesc:"500 ₸ · ожидание 1,5–2 часа",
  foot:"Суши · Пицца · Доставка",
  cart_h:"Корзина",more:"Смотреть состав",comp:"Состав сета",close:"Закрыть",newb:"Новинка",pay:"Способ оплаты",pay_cash:"Наличными",pay_kaspi:"Перевод Kaspi",delnote:"Доставка 500 ₸. Оплата курьеру при получении.",m_pay:"Оплата",photonote:"Картинки нарисованы по составу каждого сета: количество роллов, пицц и крылышек точное. Нажмите на сет, чтобы увидеть состав.",bar_open:"Открыть →",food:"Еда",delivery:"Доставка",total:"Итого",
  name:"Ваше имя",address:"Адрес (улица, дом, квартира)",comment:"Комментарий (необязательно)",send:"Отправить в WhatsApp",
  remember:"Имя и адрес сохраняются на этом устройстве. В следующий раз заказ в одно касание.",
  empty:"Корзина пуста",empty_b:"Перейти в меню",need:"Выберите сет из меню, укажите имя и адрес.",ready:"Откроется WhatsApp, отправьте сообщение.",
  dec:"Убрать",inc:"Добавить",bar:"Корзина",
  m_hello:"Здравствуйте! Хочу сделать заказ.",m_name:"Имя",m_addr:"Адрес",m_order:"Заказ",m_food:"Еда",m_del:"Доставка",m_tot:"Итого",m_com:"Комментарий",
  m_rev:"Здравствуйте! Мой отзыв о «3 Таяқша»: "}
};
var lang="kk", cat="all", query="", cart={}, session={}, sortMode="def";
var EDIT = location.hash==="#edit";
try{var sv=localStorage.getItem("lang3t");if(sv==="ru"||sv==="kk")lang=sv}catch(e){}
function $(s){return document.querySelector(s)}
function money(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" ₸"}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

// Фото жоқ кезде: тағам иллюстрациясы
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rnd(seed){var s=seed||1;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function plate(kind,id){
  var R=rnd(hash(id+kind)),s='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="300" fill="url(#bgG)"/>',i,a,r,x,y;
  if(kind==="pizza"){
    s+='<ellipse cx="200" cy="268" rx="118" ry="9" fill="#000" opacity=".4"/><g class="rot">';
    s+='<circle cx="200" cy="150" r="128" fill="#2a1d14" stroke="#3b2a1d" stroke-width="2"/>';
    s+='<circle cx="200" cy="150" r="108" fill="#c98a3f"/><circle cx="200" cy="150" r="95" fill="#e0561f"/><circle cx="200" cy="150" r="91" fill="#f2c25a" opacity=".92"/>';
    for(i=0;i<16;i++){a=R()*6.283;r=Math.sqrt(R())*82;s+='<circle cx="'+(200+Math.cos(a)*r).toFixed(1)+'" cy="'+(150+Math.sin(a)*r).toFixed(1)+'" r="'+(5+R()*6).toFixed(1)+'" fill="#fbe08f" opacity=".6"/>'}
    for(i=0;i<9;i++){a=i/9*6.283+R()*.4;r=i%3===0?20:58+R()*16;x=200+Math.cos(a)*r;y=150+Math.sin(a)*r;
      s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="12" fill="#a5281c" stroke="#7c1b12" stroke-width="1.5"/><circle cx="'+(x-3).toFixed(1)+'" cy="'+(y-3).toFixed(1)+'" r="2.5" fill="#c9473a"/>'}
    for(i=0;i<6;i++){a=R()*6.283;r=30+R()*52;s+='<ellipse cx="'+(200+Math.cos(a)*r).toFixed(1)+'" cy="'+(150+Math.sin(a)*r).toFixed(1)+'" rx="7" ry="3.5" fill="#4f9a4a" transform="rotate('+Math.round(R()*180)+' '+(200+Math.cos(a)*r).toFixed(1)+' '+(150+Math.sin(a)*r).toFixed(1)+')"/>'}
    for(i=0;i<6;i++){a=i/6*6.283+.3;s+='<line x1="200" y1="150" x2="'+(200+Math.cos(a)*108).toFixed(1)+'" y2="'+(150+Math.sin(a)*108).toFixed(1)+'" stroke="#1a1a1d" stroke-width="1.6" opacity=".75"/>'}
    s+='</g>';
  }else{
    var big=kind==="hero",F=["#ff7a2f","#e8553a","#9bc76b","#f2c14e","#f08a8a"];
    s+='<ellipse cx="200" cy="272" rx="124" ry="9" fill="#000" opacity=".45"/><g class="rot">';
    s+='<circle cx="200" cy="150" r="130" fill="url(#pg)" stroke="#3d3d44" stroke-width="2"/><circle cx="200" cy="150" r="112" fill="none" stroke="#2b2b30" stroke-width="1.5"/>';
    function maki(x,y,r,c){s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" fill="#0c0d0c"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(r*.8).toFixed(1)+'" fill="#f1ede3"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(r*.34).toFixed(1)+'" fill="'+c+'"/>'}
    if(big){
      for(i=0;i<8;i++){a=i/8*6.283+.2;maki(200+Math.cos(a)*84,150+Math.sin(a)*84,19,F[Math.floor(R()*5)])}
      for(i=0;i<4;i++){a=i/4*6.283+.8;maki(200+Math.cos(a)*38,150+Math.sin(a)*38,15,F[Math.floor(R()*5)])}
      s+='<circle cx="200" cy="150" r="9" fill="#8bbf5a"/>';
    }else{
      var n=6+Math.floor(R()*3);
      for(i=0;i<n;i++){a=i/n*6.283+R()*.15;maki(200+Math.cos(a)*76,150+Math.sin(a)*76,22,F[Math.floor(R()*5)])}
      s+='<ellipse cx="184" cy="154" rx="17" ry="9" fill="#f2a3b6" transform="rotate(-18 184 154)"/><circle cx="216" cy="142" r="9" fill="#8bbf5a"/><circle cx="214" cy="170" r="13" fill="#1b1008" stroke="#3a2a20" stroke-width="2"/>';
    }
    s+='</g><line x1="258" y1="282" x2="380" y2="222" stroke="#d9b27a" stroke-width="4" stroke-linecap="round"/><line x1="246" y1="268" x2="368" y2="206" stroke="#c49a60" stroke-width="4" stroke-linecap="round"/>';
  }
  return s+'</svg>';
}
// Фото жүктелмесе, иллюстрация көрінеді
function imgFail(el){
  var id=el.getAttribute("data-id")||"x";
  if(id==="hero"){PHOTOS.hero="";session.hero="";heroKey="";renderHero();return}
  var w=document.createElement("div");w.innerHTML=plate("sushi",id);if(el.parentNode)el.parentNode.replaceChild(w.firstChild,el);
}
function media(id,kind,alt){
  var src=session[id]||PHOTOS[id]||"";
  var h=src?'<img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="'+(id==="hero"?"eager":"lazy")+'" decoding="async" data-id="'+id+'" onerror="imgFail(this)">':plate(kind,id);
  if(EDIT)h+='<label class="up" for="u_'+id+'">Фото</label><input type="file" accept="image/*" id="u_'+id+'" data-up="'+id+'" hidden>';
  return h;
}

function applyLang(){
  var t=T[lang]; document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(function(el){el.textContent=t[el.dataset.t]});
  document.querySelectorAll("[data-h]").forEach(function(el){el.innerHTML=t[el.dataset.h]});
  document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===lang)});
  $("#q").placeholder=t.ph_search;
  var mqi={kk:["Суши","Пицца","Жеткізу 500 ₸","Күту 1,5–2 сағат","09:00–01:00"],ru:["Суши","Пицца","Доставка 500 ₸","Ожидание 1,5–2 часа","09:00–01:00"]}[lang],half="";
  for(var k=0;k<2;k++)mqi.forEach(function(w){half+="<span>"+esc(w)+"</span><b>◆</b>"});
  $("#mq").innerHTML=half+half;
  renderHero();
  renderCats();renderGrid();renderCart();renderPromos();renderRevs();
  if(setOpenId)fillSet(setOpenId);
}
function renderPromos(){
  var t=T[lang],box=$("#promos");box.innerHTML="";
  if(!PROMOS.length){
    box.style.display="block";
    box.innerHTML='<div class="empty-card"><strong>'+t.promo_empty_t+'</strong><p>'+t.promo_empty+'</p><a class="btn" target="_blank" rel="noopener" href="https://www.instagram.com/3_tayaqsha_semey">'+t.promo_btn+'</a></div>';return}
  box.style.display="";
  PROMOS.forEach(function(p){var d=document.createElement("div");d.className="pcard";
    d.innerHTML='<strong>'+esc((p.t||{})[lang]||"")+'</strong><p>'+esc((p.p||{})[lang]||"")+'</p>';box.appendChild(d)});
}
function renderRevs(){
  var t=T[lang],box=$("#revs");box.innerHTML="";
  if(!REVIEWS.length){
    box.style.display="block";
    box.innerHTML='<div class="empty-card"><strong>'+t.rev_empty_t+'</strong><p>'+t.rev_empty+'</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(t.m_rev)+'">'+t.rev_btn+'</a></div>';return}
  box.style.display="";
  REVIEWS.forEach(function(r){var d=document.createElement("figure");d.className="rev";
    d.innerHTML='<q>'+esc(r[lang]||r.kk||r.ru||"")+'</q><cite>'+esc(r.name||"")+'</cite>';box.appendChild(d)});
}
function actHTML(id){
  var t=T[lang],q=cart[id]||0;
  if(!q)return '<button class="add" type="button" data-add="'+id+'">'+t.add+'</button>';
  return '<div class="qty"><button type="button" aria-label="'+t.dec+'" data-d="-1" data-id="'+id+'">−</button><output>'+q+'</output><button type="button" aria-label="'+t.inc+'" data-d="1" data-id="'+id+'">+</button></div>';
}
function tierOf(p){return p<6000?"t1":p<7000?"t2":"t3"}
function renderCats(){
  var t=T[lang],c=$("#cats"),sl=$("#sort");c.innerHTML="";
  ["all","t1","t2","t3"].forEach(function(k){
    var n=MENU.filter(function(m){return k==="all"||tierOf(m.price)===k}).length;
    var b=document.createElement("button");b.className="cat";b.type="button";b.dataset.cat=k;b.setAttribute("aria-pressed",k===cat);
    b.textContent=t["cat_"+k]+(MENU.length?" · "+n:"");c.appendChild(b)});
  sl.innerHTML="";
  [["def",t.sort_def],["asc",t.sort_asc],["desc",t.sort_desc]].forEach(function(o){
    var op=document.createElement("option");op.value=o[0];op.textContent=o[1];if(o[0]===sortMode)op.selected=true;sl.appendChild(op)});
}
function loadMenu(){
  var src=window.MENU_DATA||[];
  if(window.T3_DEMO){try{var dm=JSON.parse(localStorage.getItem("t3demo_menu")||"null");if(Array.isArray(dm))src=dm}catch(e){}}
  MENU=src.filter(function(m){return m&&m.id&&m.name&&typeof m.price==="number"&&!m.hidden});
  MENU.forEach(function(m){if(m.img)PHOTOS[m.id]=m.img});
  MENU_STATE=MENU.length?"ok":"err";applyLang();
}
function renderGrid(anim){
  var t=T[lang],g=$("#grid"),qq=query.trim().toLowerCase();g.innerHTML="";
  if(!MENU.length){g.innerHTML='<div class="none">'+(MENU_STATE==="err"?t.err:t.loading)+'</div>';return}
  var list=MENU.filter(function(m){
    if(cat!=="all"&&tierOf(m.price)!==cat)return false;
    return !qq||((m.name||"")+" "+(m.kk||"")+" "+(m.ru||"")+" "+(m.items_ru||[]).join(" ")+" "+(m.items_kk||[]).join(" ")).toLowerCase().indexOf(qq)>-1});
  if(sortMode==="asc")list.sort(function(a,b){return a.price-b.price});
  else if(sortMode==="desc")list.sort(function(a,b){return b.price-a.price});
  if(!list.length){g.innerHTML='<div class="none">'+t.none+'</div>';return}
  list.forEach(function(m,ix){
    var c=document.createElement("article");c.className="card"+(anim?" stg":"");c.style.setProperty("--i",ix);
    c.innerHTML='<div class="ph" data-open="'+m.id+'">'+media(m.id,"sushi",m.name)+'<div class="badges"><span class="badge">'+t.tagS+'</span>'+(m.new?'<span class="badge pick">'+t.newb+'</span>':'')+(m.pick?'<span class="badge pick">'+t.pick+'</span>':'')+'</div><span class="peek" aria-hidden="true">'+t.more+'</span></div>'+
      '<div class="cb"><h3>'+esc(m.name)+'</h3><p>'+esc(m[lang]||"")+'</p><button class="more" type="button" data-open="'+m.id+'">'+t.more+' <span aria-hidden="true">→</span></button><div class="crow"><span class="price">'+money(m.price)+'</span><div data-act="'+m.id+'">'+actHTML(m.id)+'</div></div></div>';
    g.appendChild(c);
  });
}
function totals(){var sub=0,n=0;MENU.forEach(function(m){var q=cart[m.id]||0;n+=q;sub+=q*m.price});return{sub:sub,n:n}}
function buildMsg(){
  var t=T[lang],x=totals(),L=[t.m_hello,""];
  L.push(t.m_name+": "+$("#nm").value.trim());
  L.push(t.m_addr+": "+$("#ad").value.trim());
  L.push("","*"+t.m_order+":*");
  MENU.forEach(function(m){var q=cart[m.id]||0;if(q)L.push("• "+m.name+" × "+q)});
  var pv=document.querySelector('input[name="pay"]:checked');
  L.push("",t.m_pay+": "+(pv&&pv.value==="kaspi"?t.pay_kaspi:t.pay_cash),t.m_del+": "+money(DELIVERY));
  var cm=$("#cm").value.trim();if(cm)L.push("",t.m_com+": "+cm);
  return L.join("\n");
}
function renderCart(){
  var t=T[lang],ul=$("#lines"),x=totals();ul.innerHTML="";
  MENU.forEach(function(m){var q=cart[m.id]||0;if(!q)return;
    var li=document.createElement("li");
    li.innerHTML='<span class="nm">'+esc(m.name)+'</span><div class="ls"><div class="qty"><button type="button" aria-label="'+t.dec+'" data-d="-1" data-id="'+m.id+'">−</button><output>'+q+'</output><button type="button" aria-label="'+t.inc+'" data-d="1" data-id="'+m.id+'">+</button></div></div>';
    ul.appendChild(li)});
  if(!x.n){var li=document.createElement("li");li.innerHTML='<div class="emptyc"><span>'+t.empty+'</span><button class="btn ghost" type="button" data-go="menu">'+t.empty_b+'</button></div>';ul.appendChild(li)}
  $("#form").hidden=!x.n;
  var ok=x.n>0&&$("#nm").value.trim()&&$("#ad").value.trim();
  $("#wa").href="https://wa.me/"+WA+(x.n?"?text="+encodeURIComponent(buildMsg()):"");
  $("#msg").textContent=ok?t.ready:t.need;
  var c=$("#cnt");c.hidden=!x.n;c.textContent=x.n;
  $("#barL").textContent=t.bar+" · "+x.n;$("#barR").textContent=t.bar_open;
  renderBar();
}
// Сет құрамы терезесі: сетті басқанда ашылады, құрамы біртіндеп шығады
var setOpenId=null,setLast=null;
function fillSet(id){
  var m=MENU.filter(function(x){return x.id===id})[0];if(!m)return false;
  var t=T[lang],items=m["items_"+lang]||m.items_ru||[];
  $("#smIn").innerHTML='<button class="ib smx" id="smClose" type="button" aria-label="'+t.close+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
    '<div class="smph">'+media(m.id,"sushi",m.name)+'</div>'+
    '<div class="smb"><span class="smtag">'+t.comp+'</span><h3 id="smName">'+esc(m.name)+'</h3><p class="smsum">'+esc(m[lang]||"")+'</p>'+
    '<ol class="sitems">'+items.map(function(x,i){return '<li style="--i:'+i+'">'+esc(x)+'</li>'}).join("")+'</ol>'+
    '<div class="smrow"><span class="price">'+money(m.price)+'</span><div data-act="'+m.id+'">'+actHTML(m.id)+'</div></div></div>';
  return true;
}
function openSet(id){
  if(!fillSet(id))return;
  if(!setOpenId)setLast=document.activeElement;
  setOpenId=id;
  var s=$("#setm");s.classList.remove("open");void s.offsetWidth;s.classList.add("open");
  $("#sov").classList.add("open");s.setAttribute("aria-hidden","false");
  document.documentElement.classList.add("lock");
  $("#smClose").focus();
}
function closeSet(){
  if(!setOpenId)return;setOpenId=null;
  $("#setm").classList.remove("open");$("#sov").classList.remove("open");$("#setm").setAttribute("aria-hidden","true");
  if(!drawerOpen())document.documentElement.classList.remove("lock");
  if(setLast&&setLast.focus)setLast.focus();
}
function drawerOpen(){return $("#drawer").classList.contains("open")}
function renderBar(){var show=totals().n>0&&!drawerOpen();$("#bbar").hidden=!show;document.body.classList.toggle("hasbar",show)}
var lastFocus=null;
function openCart(o){
  var d=$("#drawer");if(o===drawerOpen())return;
  if(o)lastFocus=document.activeElement;
  d.classList.toggle("open",o);$("#ov").classList.toggle("open",o);d.setAttribute("aria-hidden",o?"false":"true");
  document.documentElement.classList.toggle("lock",o);
  if(o)$("#dClose").focus();else if(lastFocus&&lastFocus.focus)lastFocus.focus();
  renderBar();
}
function setMenu(o){$("#mnav").classList.toggle("open",o);$("#burger").setAttribute("aria-expanded",o)}
function change(id,d,from){
  cart[id]=Math.max(0,(cart[id]||0)+d);
  document.querySelectorAll('[data-act="'+id+'"]').forEach(function(el){el.innerHTML=actHTML(id)});
  renderCart();
  var root=from==="cart"?"#lines":(from==="modal"?'#setm [data-act="'+id+'"]':'#grid [data-act="'+id+'"]');
  var nb=$(root+' button[data-id="'+id+'"][data-d="'+d+'"]')||$(root+" button");
  (nb||$("#dClose")).focus();
}
var REDUCE=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function retrig(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
function bump(){retrig($("#cartBtn"),"bump");retrig($("#cnt"),"pop")}
// Себетке қосқанда кішкентай нүкте себет белгішесіне ұшады
function fly(from){
  var to=$("#cartBtn").getBoundingClientRect(),f=from.getBoundingClientRect();
  if(!to.width||!f.width||!document.body.animate)return;
  var d=document.createElement("i");d.className="fly";document.body.appendChild(d);
  var x0=f.left+f.width/2-7,y0=f.top+f.height/2-7,x1=to.left+to.width/2-7,y1=to.top+to.height/2-7;
  var an=d.animate([
    {transform:"translate("+x0+"px,"+y0+"px) scale(1)",opacity:1},
    {transform:"translate("+((x0+x1)/2)+"px,"+(Math.min(y0,y1)-70)+"px) scale(1.25)",opacity:1,offset:.5},
    {transform:"translate("+x1+"px,"+y1+"px) scale(.4)",opacity:.9}
  ],{duration:650,easing:"cubic-bezier(.4,0,.2,1)"});
  an.onfinish=function(){d.remove();bump()};
  an.oncancel=function(){d.remove()};
}
(function(){
  var p=$("#prog"),tk=false;
  function u(){tk=false;var h=document.documentElement.scrollHeight-window.innerHeight;p.style.transform="scaleX("+(h>0?Math.min(1,window.scrollY/h):0)+")"}
  window.addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(u)}},{passive:true});u();
})();
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-add],[data-d]");
  if(b){var id=b.dataset.add||b.dataset.id,add=b.dataset.add?1:Number(b.dataset.d),inCart=!!b.closest("#lines"),inSet=!!b.closest("#setm");
    if(add>0&&!inCart&&!REDUCE&&!drawerOpen())fly(b);
    change(id,add,inCart?"cart":(inSet?"modal":"card"));return}
  var op=e.target.closest("[data-open]");
  if(op){openSet(op.getAttribute("data-open"));return}
  if(e.target.closest("#sov")||e.target.closest("#smClose")){closeSet();return}
  var ct=e.target.closest(".cat");
  if(ct){cat=ct.dataset.cat;document.querySelectorAll(".cat").forEach(function(x){x.setAttribute("aria-pressed",x===ct)});renderGrid(true);return}
  var lb=e.target.closest(".lang button");
  if(lb){lang=lb.dataset.l;try{localStorage.setItem("lang3t",lang)}catch(er){}applyLang();return}
  var go=e.target.closest("[data-go]");
  if(go){openCart(false);var s=document.getElementById(go.dataset.go);if(s)s.scrollIntoView({behavior:"smooth"});return}
  if(e.target.closest("#mnav a"))setMenu(false);
});
$("#cartBtn").addEventListener("click",function(){closeSet();openCart(true)});
$("#barBtn").addEventListener("click",function(){openCart(true)});
$("#heroOrder").addEventListener("click",function(){openCart(true)});
$("#contactOrder").addEventListener("click",function(){openCart(true)});
$("#dClose").addEventListener("click",function(){openCart(false)});
$("#ov").addEventListener("click",function(){openCart(false)});
$("#burger").addEventListener("click",function(){setMenu(!$("#mnav").classList.contains("open"))});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(setOpenId)closeSet();else if(drawerOpen())openCart(false);else setMenu(false)}});
$("#q").addEventListener("input",function(e){query=e.target.value;renderGrid()});
$("#sort").addEventListener("change",function(e){sortMode=e.target.value;renderGrid(true)});
document.addEventListener("change",function(e){
  var u=e.target.dataset&&e.target.dataset.up;if(!u)return;
  var f=e.target.files[0];if(!f)return;
  var r=new FileReader();r.onload=function(){session[u]=r.result;applyLang()};r.readAsDataURL(f);
});
// Қайтадан келген клиентке аты мен мекенжай өзі толады
try{$("#nm").value=localStorage.getItem("t3name")||"";$("#ad").value=localStorage.getItem("t3addr")||""}catch(e){}
["#nm","#ad","#cm"].forEach(function(s){$(s).addEventListener("input",function(){
  try{localStorage.setItem("t3name",$("#nm").value);localStorage.setItem("t3addr",$("#ad").value)}catch(e){}
  renderCart()})});
$("#form").addEventListener("submit",function(e){e.preventDefault()});
$("#form").addEventListener("change",renderCart);
applyLang();
loadMenu();
(function(){
  if(!("IntersectionObserver" in window))return;
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
})();
