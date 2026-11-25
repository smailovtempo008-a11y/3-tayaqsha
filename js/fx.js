// Неон эффектілері: тінтуірге ілесетін жарық және 3D қисаятын карточкалар (тек тінтуір бар құрылғыда)
(function(){
  var mm=window.matchMedia;
  if(!mm||!mm("(hover:hover) and (pointer:fine)").matches||mm("(prefers-reduced-motion:reduce)").matches)return;
  var g=document.createElement("div");g.className="glow";g.setAttribute("aria-hidden","true");document.body.appendChild(g);
  var mx=-999,my=-999,cx=-999,cy=-999,raf=0,cur=null;
  function tick(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;g.style.setProperty("--mx",cx.toFixed(1)+"px");g.style.setProperty("--my",cy.toFixed(1)+"px");
    raf=Math.abs(mx-cx)+Math.abs(my-cy)>.5?requestAnimationFrame(tick):0}
  function reset(c){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}
  document.addEventListener("pointermove",function(e){
    if(e.pointerType&&e.pointerType!=="mouse")return;
    mx=e.clientX;my=e.clientY;if(cx<-900){cx=mx;cy=my}
    g.classList.add("on");if(!raf)raf=requestAnimationFrame(tick);
    var c=e.target.closest&&e.target.closest(".card");
    if(cur&&cur!==c)reset(cur);cur=c;if(!c)return;
    var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty("--rx",((.5-y)*6).toFixed(2)+"deg");c.style.setProperty("--ry",((x-.5)*8).toFixed(2)+"deg");
    c.style.setProperty("--x",(x*100).toFixed(1)+"%");c.style.setProperty("--y",(y*100).toFixed(1)+"%");
  },{passive:true});
  document.documentElement.addEventListener("pointerleave",function(){g.classList.remove("on");if(cur){reset(cur);cur=null}});
})();
