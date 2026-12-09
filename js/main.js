(function(){
  document.documentElement.classList.add("js");
  var PHONE="34600000000"; // Sustituir por el número real, con prefijo y sin +
  var wa="https://wa.me/"+PHONE;
  var w=document.getElementById("wa"); w.href=wa; w.target="_blank"; w.rel="noopener";

  var btns=document.querySelectorAll(".filters button"), figs=document.querySelectorAll("#grid figure");
  btns.forEach(function(b){
    b.addEventListener("click",function(){
      btns.forEach(function(x){x.setAttribute("aria-pressed","false")});
      b.setAttribute("aria-pressed","true");
      var f=b.dataset.f;
      figs.forEach(function(fig){fig.hidden=!(f==="all"||fig.dataset.c===f)});
    });
  });

  document.getElementById("form").addEventListener("submit",function(e){
    e.preventDefault();
    var d=new FormData(e.target);
    var t="Hola, soy "+d.get("nombre")+" ("+d.get("contacto")+"). Quiero un presupuesto de: "+d.get("tipo")+".\n\n"+d.get("msg");
    window.open(wa+"?text="+encodeURIComponent(t),"_blank","noopener");
  });

  document.querySelectorAll(".card").forEach(function(c){
    c.addEventListener("pointermove",function(e){
      var r=c.getBoundingClientRect();
      c.style.setProperty("--mx",(e.clientX-r.left)+"px");
      c.style.setProperty("--my",(e.clientY-r.top)+"px");
    });
  });

  var els=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}});
    },{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add("in")})}
})();
