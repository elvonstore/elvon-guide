
document.addEventListener('DOMContentLoaded',function(){
 var t=document.querySelector('.nav-toggle'),n=document.querySelector('nav.main');
 if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
 var sl=document.querySelector('.hero-slider');
 if(sl){var slides=sl.querySelectorAll('.slide'),dots=sl.querySelectorAll('.slider-dots button'),cur=0,timer=null;
 function show(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,j){s.classList.toggle('active',j===cur);});dots.forEach(function(d,j){d.classList.toggle('active',j===cur);});}
 function start(){if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){timer=setInterval(function(){show(cur+1);},6000);}}
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 var pv=sl.querySelector('.slider-prev'),nx=sl.querySelector('.slider-next');
 if(pv){pv.addEventListener('click',function(){stop();show(cur-1);start();});}
 if(nx){nx.addEventListener('click',function(){stop();show(cur+1);start();});}
 dots.forEach(function(d,j){d.addEventListener('click',function(){stop();show(j);start();});});
 sl.addEventListener('mouseenter',stop);sl.addEventListener('mouseleave',start);
 sl.addEventListener('focusin',stop);sl.addEventListener('focusout',start);
 start();}
 var y=document.getElementById('year'); if(y){y.textContent=new Date().getFullYear();}
});
function elvonSearch(idx,boxId,resId){
 var box=document.getElementById(boxId),res=document.getElementById(resId);
 if(!box||!res)return;
 function run(){
  var q=box.value.trim().toLowerCase();
  if(q.length<2){res.innerHTML='<p class="result">Kam az kam 2 harf likhein.</p>';return;}
  var hits=idx.filter(function(it){return (it.title+' '+it.text+' '+it.tags).toLowerCase().indexOf(q)>-1;}).slice(0,20);
  if(!hits.length){res.innerHTML='<p class="result">Koi natija nahi mila. Doosra lafz try karein.</p>';return;}
  res.innerHTML=hits.map(function(it){return '<div class="result"><p class="badge">'+it.type+'</p><h3><a href="'+it.url+'">'+it.title+'</a></h3><p>'+it.desc+'</p></div>';}).join('');
 }
 box.addEventListener('input',run);
 var params=new URLSearchParams(location.search); var q=params.get('q');
 if(q){box.value=q;run();}
}
