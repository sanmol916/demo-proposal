(function(){
  "use strict";
  var $=function(id){return document.getElementById(id);};
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fill(){
    $("introKicker").textContent=CONFIG.introKicker;
    $("introTitle").innerHTML=CONFIG.introTitle;
    $("introText").textContent=CONFIG.introText;
    $("reasonsTitle").textContent=CONFIG.reasonsTitle;
    $("reasonsNext").textContent=CONFIG.reasonsNext;
    $("questionText").textContent=CONFIG.questionText;
    $("yesBtn").textContent=CONFIG.yesLabel;
    $("noBtn").textContent=CONFIG.noLabel;
    $("yesTitle").textContent=CONFIG.yesTitle;
    $("yesText").textContent=CONFIG.yesText;
    document.title="A question for you, "+CONFIG.name+" 💍";

    var rl=$("reasonsList");
    CONFIG.reasons.forEach(function(r,i){
      var li=document.createElement("li");li.textContent=r;li.style.transitionDelay=(i*120)+"ms";
      rl.appendChild(li);
    });
  }

  function goto(step){
    document.querySelectorAll(".stage").forEach(function(s){
      s.classList.toggle("active",s.dataset.step===String(step));
    });
    if(step==="2"||step===2){
      setTimeout(function(){$("reasonsList").querySelectorAll("li").forEach(function(li){li.classList.add("in");});},120);
    }
    window.scrollTo({top:0,behavior:"smooth"});
  }

  function stars(){
    var wrap=$("stars");
    for(var i=0;i<70;i++){
      var s=document.createElement("span");s.className="star";
      s.style.left=Math.random()*100+"vw";s.style.top=Math.random()*100+"vh";
      s.style.animationDelay=(Math.random()*3)+"s";
      s.style.opacity=(0.3+Math.random()*0.7);
      s.style.transform="scale("+(0.4+Math.random())+")";
      wrap.appendChild(s);
    }
  }

  function setupNo(){
    var noBtn=$("noBtn"),yesBtn=$("yesBtn");
    var teases=CONFIG.noTeases||["No"];var idx=0,yScale=1;
    function dodge(){
      idx=(idx+1)%teases.length;noBtn.textContent=teases[idx];
      yScale=Math.min(yScale+0.14,2.4);yesBtn.style.transform="scale("+yScale+")";
      var noScale=Math.max(1-idx*0.07,0.5);
      var mx=Math.min(window.innerWidth*0.34,240),my=Math.min(window.innerHeight*0.3,200);
      noBtn.style.position="relative";
      noBtn.style.left=((Math.random()*2-1)*mx)+"px";
      noBtn.style.top=((Math.random()*2-1)*my)+"px";
      noBtn.style.transform="scale("+noScale+")";
    }
    noBtn.addEventListener("mouseenter",dodge);
    noBtn.addEventListener("click",function(e){e.preventDefault();dodge();});
    noBtn.addEventListener("touchstart",function(e){e.preventDefault();dodge();},{passive:false});
    yesBtn.addEventListener("click",function(){
      $("answer").style.display="none";
      $("celebrate").hidden=false;
      $("ring").classList.add("shine");
      confetti();
    });
  }

  function confetti(){
    if(reduced)return;
    var em=["💍","💖","✨","🎉","💕","🌹"];
    for(var i=0;i<120;i++){
      var p=document.createElement("span");p.className="confetti";
      p.textContent=em[Math.floor(Math.random()*em.length)];
      p.style.left=Math.random()*100+"vw";p.style.fontSize=(.8+Math.random()*1.5)+"rem";
      var d=2.6+Math.random()*2.6;p.style.animationDuration=d+"s";p.style.animationDelay=(Math.random()*.6)+"s";
      document.body.appendChild(p);setTimeout(function(el){return function(){el.remove();};}(p),(d+1.2)*1000);
    }
  }

  document.addEventListener("DOMContentLoaded",function(){
    fill();if(!reduced)stars();setupNo();
    document.querySelectorAll("[data-next]").forEach(function(b){
      b.addEventListener("click",function(){goto(this.dataset.next);});
    });
  });
})();
