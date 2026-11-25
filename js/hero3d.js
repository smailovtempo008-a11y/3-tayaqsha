// Бірінші бет: интерактивті 3D суши табағы (кітапханасыз, canvas). Сүйреңіз: айналады. Басыңыз: роллдар секіреді.
var heroKey="", heroStop=null;
function sushiScene(cv){
  var ctx=cv.getContext("2d"),dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0,S=100,raf=0,alive=true,vis=true,io=null;
  var yaw=.6,pitch=.98,vyaw=0,drag=null,moved=false,lastX=0,t0=performance.now(),last=t0,hov=-1,px=-999,py=-999;
  var rr=rnd(77),COL=["#ff7a2f","#e8553a","#9bc76b","#f2c14e","#f08a8a","#ff9a52"],items=[],steam=[],k;
  var hint=$("#hhint");
  function mk(a,rad,r,h,i,col){return{x:Math.cos(a)*rad,z:Math.sin(a)*rad,r:r,h:h,col:col,y:REDUCE?0:2.4,vy:0,hv:0,delay:350+i*90,sx:0,sy:0,sr:0}}
  for(k=0;k<8;k++)items.push(mk(k/8*6.2832+.2,.62,.17,.2+rr()*.05,k,COL[Math.floor(rr()*COL.length)]));
  for(k=0;k<4;k++)items.push(mk(k/4*6.2832+.8,.25,.115,.17+rr()*.04,8+k,COL[Math.floor(rr()*COL.length)]));
  for(k=0;k<7;k++)steam.push({x:(rr()-.5)*.8,z:(rr()-.5)*.5,p:rr(),sp:.0035+rr()*.003});
  var rods=[[-.9,-.05,.85,.5,-.05,1.1],[-.85,-.05,.99,.55,-.05,1.24]];
  function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);S=Math.min(W*.3,H*.355);if(REDUCE||!raf)draw(performance.now())}
  function proj(x,y,z){
    var c=Math.cos(yaw),s=Math.sin(yaw),x1=x*c+z*s,z1=-x*s+z*c,ce=Math.cos(pitch),se=Math.sin(pitch);
    var up=y*ce-z1*se,dp=y*se+z1*ce,sc=4/(4-dp);
    return {x:W/2+x1*sc*S,y:H*.5-up*sc*S,d:dp,s:sc};
  }
  function circ(cx,y,cz,r,n){ctx.beginPath();for(var i=0;i<n;i++){var a=i/n*6.2832,p=proj(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r);if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y)}ctx.closePath()}
  function shade(f){return "rgb("+(5+16*f|0)+","+(6+25*f|0)+","+(5+22*f|0)+")"}
  function roll(o){
    var y0=o.y+o.hv,n=6,i,r=o.r,yt=y0+o.h;
    for(i=0;i<=n;i++){circ(o.x,y0+o.h*i/n,o.z,r,28);ctx.fillStyle=shade(i/n);ctx.fill()}
    circ(o.x,yt,o.z,r,32);ctx.fillStyle="#0c0d0c";ctx.fill();
    circ(o.x,yt,o.z,r,32);ctx.strokeStyle="rgba(255,255,255,.16)";ctx.lineWidth=1;ctx.stroke();
    circ(o.x,yt+.002,o.z,r*.82,32);ctx.fillStyle="#f3efe6";ctx.fill();
    circ(o.x,yt+.003,o.z,r*.82,32);ctx.strokeStyle="rgba(0,0,0,.14)";ctx.lineWidth=1;ctx.stroke();
    circ(o.x,yt+.004,o.z,r*.4,24);ctx.fillStyle=o.col;ctx.fill();
    circ(o.x,yt+.005,o.z,r*.4,24);ctx.strokeStyle="rgba(0,0,0,.2)";ctx.stroke();
    var c=proj(o.x,yt,o.z);o.sx=c.x;o.sy=c.y;o.sr=r*c.s*S;
  }
  function rod(a){
    var p=proj(a[0],a[1],a[2]),q=proj(a[3],a[4],a[5]),w=Math.max(2,.034*S*(p.s+q.s)/2);
    ctx.lineCap="round";ctx.beginPath();ctx.moveTo(p.x,p.y+w*.5);ctx.lineTo(q.x,q.y+w*.5);ctx.strokeStyle="#6f5230";ctx.lineWidth=w;ctx.stroke();
    ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="#d9b27a";ctx.lineWidth=w*.8;ctx.stroke();
    ctx.beginPath();ctx.moveTo(p.x,p.y-w*.15);ctx.lineTo(q.x,q.y-w*.15);ctx.strokeStyle="rgba(255,236,200,.55)";ctx.lineWidth=w*.25;ctx.stroke();
  }
  function plate(){
    var c=proj(0,-.07,0),se=Math.sin(pitch),i,g;
    ctx.save();ctx.translate(c.x,c.y+S*.05);ctx.scale(1,se);
    g=ctx.createRadialGradient(0,0,S*.4,0,0,S*1.55);g.addColorStop(0,"rgba(0,0,0,.6)");g.addColorStop(1,"rgba(0,0,0,0)");
    ctx.fillStyle=g;ctx.fillRect(-S*1.7,-S*1.7,S*3.4,S*3.4);ctx.restore();
    for(i=0;i<6;i++){circ(0,-.06+i*.012,0,1,72);ctx.fillStyle="rgb("+(24+i*4)+","+(24+i*4)+","+(28+i*4)+")";ctx.fill()}
    var t=proj(0,0,0);g=ctx.createRadialGradient(t.x-S*.3,t.y-S*.3,S*.1,t.x,t.y,S*1.25);g.addColorStop(0,"#3a3a41");g.addColorStop(1,"#1a1a1e");
    circ(0,0,0,1,72);ctx.fillStyle=g;ctx.fill();
    circ(0,.001,0,.88,72);ctx.strokeStyle="rgba(255,255,255,.08)";ctx.lineWidth=1.5;ctx.stroke();
    ctx.save();ctx.shadowColor="rgba(200,16,46,.9)";ctx.shadowBlur=14;circ(0,.003,0,1,72);ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=1.6;ctx.stroke();ctx.restore();
    // васаби мен имбир
    var w=proj(.0,.02,.0);ctx.beginPath();ctx.ellipse(w.x,w.y,S*.07*w.s,S*.05*w.s,0,0,6.2832);ctx.fillStyle="#8bbf5a";ctx.fill();
  }
  function draw(now){
    var i,t=now-t0,g;
    ctx.clearRect(0,0,W,H);
    g=ctx.createRadialGradient(W/2,H*.56,0,W/2,H*.56,Math.max(W,H)*.65);
    g.addColorStop(0,"rgba(200,16,46,"+(.24+.05*Math.sin(t/900)).toFixed(3)+")");g.addColorStop(1,"rgba(200,16,46,0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    plate();
    items.forEach(function(o){circ(o.x,.004,o.z,o.r*1.12,24);ctx.fillStyle="rgba(0,0,0,"+Math.max(0,.4-(o.y+o.hv)*.4).toFixed(2)+")";ctx.fill()});
    var list=items.map(function(o){return {d:proj(o.x,o.y+o.h,o.z).d,o:o}});
    rods.forEach(function(a){list.push({d:proj((a[0]+a[3])/2,a[1],(a[2]+a[5])/2).d,r:a})});
    list.sort(function(a,b){return a.d-b.d});
    list.forEach(function(e){if(e.o)roll(e.o);else rod(e.r)});
    steam.forEach(function(p){
      var c=proj(p.x,.3+p.p*1.2,p.z),r=(.12+.2*p.p)*S*c.s,a=.1*Math.sin(p.p*3.1416);
      g=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,r);g.addColorStop(0,"rgba(255,255,255,"+a.toFixed(3)+")");g.addColorStop(1,"rgba(255,255,255,0)");
      ctx.fillStyle=g;ctx.fillRect(c.x-r,c.y-r,r*2,r*2)});
  }
  function frame(now){
    var dtf=Math.min(3,(now-last)/16.667);last=now;
    if(!REDUCE){
      if(!drag){yaw+=(.0035+vyaw)*dtf;vyaw*=Math.pow(.95,dtf)}
      items.forEach(function(o,idx){
        if(now-t0>=o.delay){o.vy-=.0024*dtf;o.y+=o.vy*dtf;if(o.y<0){o.y=0;o.vy=Math.abs(o.vy)>.012?-o.vy*.38:0}}
        o.hv+=((hov===idx?.08:0)-o.hv)*Math.min(1,.2*dtf)});
      steam.forEach(function(p){p.p+=p.sp*dtf;if(p.p>1)p.p=0});
    }
    draw(now);
    hov=-1;var best=1e9;
    if(px>-900)items.forEach(function(o,idx){var d=Math.hypot(px-o.sx,py-o.sy);if(d<o.sr*1.1&&d<best){best=d;hov=idx}});
    cv.style.cursor=drag?"grabbing":(hov>-1?"pointer":"grab");
  }
  function loop(now){if(!alive)return;frame(now);raf=requestAnimationFrame(loop)}
  function hop(){items.forEach(function(o,i){setTimeout(function(){if(alive&&o.y<=.001)o.vy=.04+rr()*.02},i*40)});if(REDUCE)draw(performance.now())}
  function local(e){var r=cv.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top}
  function down(e){drag={x:e.clientX,y:e.clientY,yaw:yaw,pitch:pitch};moved=false;lastX=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(er){}if(hint)hint.classList.add("off")}
  function move(e){
    local(e);
    if(!drag)return;
    var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5)moved=true;
    yaw=drag.yaw+dx*.01;pitch=Math.max(.62,Math.min(1.25,drag.pitch+dy*.005));vyaw=(e.clientX-lastX)*.0015;lastX=e.clientX;
    if(REDUCE)draw(performance.now());
  }
  function up(){if(drag&&!moved)hop();drag=null}
  function leave(){px=py=-999}
  cv.addEventListener("pointerdown",down);cv.addEventListener("pointermove",move);cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",function(){drag=null});cv.addEventListener("pointerleave",leave);
  window.addEventListener("resize",size);
  size();
  if(REDUCE){draw(performance.now())}
  else{
    last=performance.now();raf=requestAnimationFrame(loop);
    if("IntersectionObserver" in window){io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting&&!raf&&alive){last=performance.now();raf=requestAnimationFrame(loop)}
      else if(!e.isIntersecting&&raf){cancelAnimationFrame(raf);raf=0}})});io.observe(cv)}
  }
  return function(){alive=false;if(raf)cancelAnimationFrame(raf);raf=0;window.removeEventListener("resize",size);if(io)io.disconnect()};
}
function renderHero(){
  var hm=$("#hmedia"),custom=session.hero||PHOTOS.hero,hint=$("#hhint");
  var key=custom?("img"+custom):"3d";
  if(key===heroKey)return;heroKey=key;
  if(heroStop){heroStop();heroStop=null}
  if(custom){hm.innerHTML=media("hero","hero","3 Tayaqsha");hint.hidden=true;return}
  hm.innerHTML='<canvas id="hc" role="img" aria-label="3D"></canvas>';
  var cv=$("#hc");
  if(!cv.getContext||!cv.getContext("2d")){hm.innerHTML=media("hero","hero","3 Tayaqsha");hint.hidden=true;return}
  hint.hidden=false;hint.classList.remove("off");
  heroStop=sushiScene(cv);
}
