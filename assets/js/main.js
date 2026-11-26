
document.addEventListener('DOMContentLoaded',function(){
 var t=document.querySelector('.nav-toggle'),n=document.querySelector('nav.main');
 if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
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
