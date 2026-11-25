// TAYAQSHA · мәзірді басқару беті.
// Өзгерістер GitHub API арқылы data/menu.js файлына (және фотолар assets/img/ ішіне) жазылады.
(function(){
  var $=function(s){return document.querySelector(s)};
  var KEY="t3admin", API="https://api.github.com", DEMO=!!window.T3_DEMO, DKEY="t3demo_menu";
  var cfg={tok:"",own:"",rep:""}, menu=[], menuSha=null, dirty=false, pendingImg={}, delArm=null;
  var HEAD='// 3 Tayaqsha мәзірі. Басқару бетінен (admin.html) өзгертіледі.\n'+
    '//   name / price   : атауы мен бағасы (₸)\n//   kk / ru        : қысқаша сипаттама (карточкада)\n'+
    '//   items_kk / ru  : толық құрамы (сетті басқанда ашылады)\n//   img            : фото (assets/img/ ішінде)\n'+
    '//   hidden         : true болса, сайтта көрсетілмейді\n';

  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function b64enc(str){return btoa(unescape(encodeURIComponent(str)))}
  function b64dec(b){return decodeURIComponent(escape(atob(b.replace(/\s/g,""))))}
  function status(el,txt,kind){el.textContent=txt;el.className="st"+(kind?" "+kind:"")}
  function gh(path,opt){
    opt=opt||{};
    return fetch(API+"/repos/"+encodeURIComponent(cfg.own)+"/"+encodeURIComponent(cfg.rep)+"/contents/"+path+(opt.method?"":"?ref=main&t="+Date.now()),{
      method:opt.method||"GET",
      headers:{"Authorization":"Bearer "+cfg.tok,"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"},
      body:opt.body?JSON.stringify(opt.body):undefined
    }).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.message||("HTTP "+r.status));e.status=r.status;throw e}return j})});
  }
  function errText(e){
    if(e.status===401)return "Кілт дұрыс емес немесе мерзімі біткен.";
    if(e.status===403)return "Кілтке рұқсат жетпейді: Contents → Read and write керек.";
    if(e.status===404)return "Репозиторий немесе data/menu.js табылмады. Аккаунт пен репозиторий атауын тексеріңіз.";
    if(e.status===409)return "Файлды басқа біреу өзгертті. Бетті жаңартып, қайта көріңіз.";
    return "Қате: "+(e.message||"белгісіз")+". Интернетті тексеріп, қайта көріңіз.";
  }

  // ---- кіру ----
  try{var sv=JSON.parse(localStorage.getItem(KEY)||"null");if(sv){cfg=sv;$("#tok").value=sv.tok;$("#own").value=sv.own;$("#rep").value=sv.rep}}catch(e){}
  $("#go").addEventListener("click",login);
  $("#tok").addEventListener("keydown",function(e){if(e.key==="Enter")login()});
  $("#logout").addEventListener("click",function(){
    if(DEMO){try{localStorage.removeItem(DKEY)}catch(e){}pendingImg={};dirty=false;$("#save").disabled=true;startDemo();status($("#st"),"Бастапқы мәзір қайтарылды","ok");return}
    try{localStorage.removeItem(KEY)}catch(e){}location.reload()});
  if(DEMO)startDemo();else if(cfg.tok)login();

  // ---- демо режимі: өзгерістер тек осы құрылғыда (браузерде) сақталады ----
  function startDemo(){
    var d=null;try{d=JSON.parse(localStorage.getItem(DKEY)||"null")}catch(e){}
    menu=Array.isArray(d)?d:JSON.parse(JSON.stringify(window.MENU_DATA||[]));
    $("#login").hidden=true;$("#editor").hidden=false;$("#savebar").hidden=false;
    $("#logout").textContent="Демоны бастапқы күйге қайтару";
    render();
  }

  function login(){
    cfg={tok:$("#tok").value.trim(),own:$("#own").value.trim(),rep:$("#rep").value.trim()};
    if(!cfg.tok){status($("#lst"),"Кілтті қойыңыз.","bad");return}
    status($("#lst"),"Тексеріп жатырмын…");$("#go").disabled=true;
    gh("data/menu.js").then(function(j){
      var txt=b64dec(j.content),a=txt.indexOf("["),b=txt.lastIndexOf("]");
      menu=JSON.parse(txt.slice(a,b+1));menuSha=j.sha;
      try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}
      $("#login").hidden=true;$("#editor").hidden=false;$("#savebar").hidden=false;
      render();
    }).catch(function(e){status($("#lst"),errText(e),"bad")}).then(function(){$("#go").disabled=false});
  }

  // ---- тізім ----
  function lines(a){return (a||[]).join("\n")}
  function toArr(s){return s.split("\n").map(function(x){return x.trim()}).filter(Boolean)}
  function imgSrc(m){return pendingImg[m.id]?pendingImg[m.id].preview:(m.img||"assets/img/logo-sm.png")}
  function render(){
    var q=$("#find").value.trim().toLowerCase(),L=$("#list");L.innerHTML="";
    var shown=0;
    menu.forEach(function(m,ix){
      if(q&&(m.name||"").toLowerCase().indexOf(q)<0)return;shown++;
      var d=document.createElement("article");d.className="it"+(m.hidden?" off":"")+(m._new?" new":"");d.dataset.ix=ix;
      d.innerHTML=
        '<div class="ih"><img class="th" src="'+esc(imgSrc(m))+'" alt="">'+
        '<div class="ihf"><div class="two">'+
          '<label>Атауы'+(m._new?'<span class="tag">жаңа</span>':'')+'<input type="text" data-f="name" value="'+esc(m.name)+'"></label>'+
          '<label>Бағасы<span class="pr"><input type="number" inputmode="numeric" min="0" step="10" data-f="price" value="'+esc(m.price)+'"></span></label>'+
        '</div>'+
        '<label class="sw"><input type="checkbox" data-f="show"'+(m.hidden?'':' checked')+'> Сайтта көрсету</label></div></div>'+
        '<details'+(m._new?' open':'')+'><summary>Құрамы, сипаттама, фото</summary><div class="adb">'+
          '<label>Қысқаша (қазақша), мысалы: 40 дана суши + пицца<input type="text" data-f="kk" value="'+esc(m.kk)+'"></label>'+
          '<label>Қысқаша (орысша)<input type="text" data-f="ru" value="'+esc(m.ru)+'"></label>'+
          '<label>Құрамы (қазақша) — әр жолға бір өнім<textarea data-f="items_kk" placeholder="Филадельфия — 10 дана">'+esc(lines(m.items_kk))+'</textarea></label>'+
          '<label>Құрамы (орысша) — әр жолға бір өнім<textarea data-f="items_ru" placeholder="Филадельфия — 10 шт">'+esc(lines(m.items_ru))+'</textarea></label>'+
          '<label>Фото (суретті таңдаңыз)<input type="file" accept="image/*" data-f="img"></label>'+
          '<div class="row" data-del><button class="btn danger" type="button" data-act="del">Сетті өшіру</button></div>'+
        '</div></details>';
      L.appendChild(d);
    });
    var hid=menu.filter(function(m){return m.hidden}).length;
    $("#count").textContent="Барлығы "+menu.length+" сет"+(hid?" · "+hid+" жасырын":"")+(q?" · табылды: "+shown:"");
  }
  function mark(){dirty=true;$("#save").disabled=false;status($("#st"),"Сақталмаған өзгеріс бар")}

  $("#find").addEventListener("input",render);
  $("#list").addEventListener("input",function(e){
    var f=e.target.dataset.f,it=e.target.closest(".it");if(!f||!it||f==="img")return;
    var m=menu[+it.dataset.ix],v=e.target.value;
    if(f==="price")m.price=Math.max(0,Math.round(Number(v)||0));
    else if(f==="show"){m.hidden=!e.target.checked;if(!m.hidden)delete m.hidden;it.classList.toggle("off",!!m.hidden)}
    else if(f==="items_kk"||f==="items_ru")m[f]=toArr(v);
    else m[f]=v;
    mark();
  });
  $("#list").addEventListener("change",function(e){
    var it=e.target.closest(".it");if(!it)return;
    if(e.target.dataset.f==="show"){var m0=menu[+it.dataset.ix];m0.hidden=!e.target.checked;if(!m0.hidden)delete m0.hidden;it.classList.toggle("off",!!m0.hidden);mark();return}
    if(e.target.dataset.f!=="img")return;
    var m=menu[+it.dataset.ix],file=e.target.files[0];if(!file)return;
    resize(file,DEMO?640:900).then(function(url){
      pendingImg[m.id]={data:url.split(",")[1],preview:url};
      it.querySelector(".th").src=url;mark();
    }).catch(function(){status($("#st"),"Суретті ашу мүмкін болмады. Басқа сурет таңдаңыз.","bad")});
  });
  $("#list").addEventListener("click",function(e){
    var b=e.target.closest("[data-act]");if(!b)return;
    var it=b.closest(".it"),ix=+it.dataset.ix,box=it.querySelector("[data-del]");
    if(b.dataset.act==="del"){
      box.innerHTML='<span class="confirm">«'+esc(menu[ix].name)+'» өшірілсін бе?</span><button class="btn danger" type="button" data-act="yes">Иә, өшіру</button><button class="btn ghost" type="button" data-act="no">Жоқ</button>';
    }else if(b.dataset.act==="yes"){delete pendingImg[menu[ix].id];menu.splice(ix,1);mark();render()}
    else if(b.dataset.act==="no"){render()}
  });
  $("#addSet").addEventListener("click",function(){
    var mx=menu.reduce(function(a,m){var n=parseInt(String(m.id).replace(/\D/g,""),10)||0;return Math.max(a,n)},0);
    var id="s"+String(mx+1).padStart(2,"0");
    menu.unshift({id:id,name:"Жаңа сет",price:0,kk:"",ru:"",items_kk:[],items_ru:[],img:"",new:true,_new:true});
    $("#find").value="";mark();render();
    var first=$("#list .it input[data-f=name]");if(first){first.focus();first.select()}
  });

  function resize(file,max){
    return new Promise(function(res,rej){
      var fr=new FileReader();fr.onerror=rej;
      fr.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){
        var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");
        c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
        c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.84))};im.src=fr.result};
      fr.readAsDataURL(file);
    });
  }

  // ---- сақтау ----
  function validate(){
    for(var i=0;i<menu.length;i++){var m=menu[i];
      if(!String(m.name||"").trim())return "Бір сеттің атауы бос. Атауын жазыңыз.";
      if(!(m.price>0))return "«"+m.name+"» сетінің бағасы жоқ. Бағасын жазыңыз.";}
    return "";
  }
  $("#save").addEventListener("click",function(){
    var err=validate();if(err){status($("#st"),err,"bad");return}
    var btn=$("#save");btn.disabled=true;status($("#st"),"Сақтап жатырмын…");
    if(DEMO){
      Object.keys(pendingImg).forEach(function(id){menu.forEach(function(m){if(m.id===id)m.img=pendingImg[id].preview})});pendingImg={};
      var dc=menu.map(function(m){var o={};Object.keys(m).forEach(function(k){if(k.charAt(0)!=="_")o[k]=m[k]});o.ru=o.ru||o.kk||"";o.kk=o.kk||o.ru||"";
        if(!o.items_ru||!o.items_ru.length)o.items_ru=o.items_kk||[];if(!o.items_kk||!o.items_kk.length)o.items_kk=o.items_ru||[];return o});
      try{localStorage.setItem(DKEY,JSON.stringify(dc));menu=dc;dirty=false;render();status($("#st"),"Сақталды. «Сайтқа өту» басып көріңіз.","ok")}
      catch(e){status($("#st"),"Сақталмады: фото тым көп. Бір-екі фотомен көріңіз.","bad");btn.disabled=false}
      return;
    }
    var ids=Object.keys(pendingImg),chain=Promise.resolve();
    ids.forEach(function(id){chain=chain.then(function(){
      var path="assets/img/"+id+"-"+Date.now().toString(36)+".jpg";
      return gh(path,{method:"PUT",body:{message:"Фото: "+id,content:pendingImg[id].data,branch:"main"}}).then(function(){
        menu.forEach(function(m){if(m.id===id)m.img=path});delete pendingImg[id];
      });
    })});
    chain.then(function(){
      var clean=menu.map(function(m){var o={};Object.keys(m).forEach(function(k){if(k.charAt(0)!=="_")o[k]=m[k]});
        o.name=String(o.name).trim();o.ru=o.ru||o.kk||"";o.kk=o.kk||o.ru||"";
        if(!o.items_ru||!o.items_ru.length)o.items_ru=o.items_kk||[];if(!o.items_kk||!o.items_kk.length)o.items_kk=o.items_ru||[];return o});
      var txt=HEAD+"window.MENU_DATA = [\n"+clean.map(function(o){return "  "+JSON.stringify(o)}).join(",\n")+"\n];\n";
      return gh("data/menu.js",{method:"PUT",body:{message:"Мәзір жаңартылды",content:b64enc(txt),sha:menuSha,branch:"main"}}).then(function(j){
        menuSha=j.content.sha;menu=clean;dirty=false;render();
        status($("#st"),"Сақталды. Сайтта 1–2 минутта жаңарады.","ok");
      });
    }).catch(function(e){status($("#st"),errText(e),"bad");btn.disabled=false});
  });
  window.addEventListener("beforeunload",function(e){if(dirty){e.preventDefault();e.returnValue=""}});
})();
