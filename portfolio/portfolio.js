(function(){
var items=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(e.isIntersecting){e.target.style.transitionDelay=(n++%4)*80+'ms';e.target.classList.add('in');io.unobserve(e.target);setTimeout(function(){e.target.style.transitionDelay=''},1000)}})},{rootMargin:'0px 0px -6% 0px'});
 items.forEach(function(el){io.observe(el)});
}else items.forEach(function(el){el.classList.add('in')});
var box=document.querySelector('dialog');if(!box)return;
var img=box.querySelector('img'),count=box.querySelector('span'),list=[],i=0,x=null;
function show(n){i=(n+list.length)%list.length;img.style.animation='none';void img.offsetWidth;img.style.animation='';img.src=list[i];img.alt='ผลงานชิ้นที่ '+(i+1);count.textContent=(i+1)+' / '+list.length}
document.querySelectorAll('[data-count]').forEach(function(g){var all=[];for(var k=1;k<=+g.dataset.count;k++)all.push(g.dataset.dir+k+'.webp');
 g.querySelectorAll('button').forEach(function(b,n){b.onclick=function(){list=all;show(n);box.showModal();document.body.style.overflow='hidden'}})});
box.addEventListener('close',function(){document.body.style.overflow=''});
box.addEventListener('click',function(e){var s=e.target.dataset.step;if(s)show(i+Number(s));else if('close' in e.target.dataset||e.target.classList.contains('stage'))box.close()});
box.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
var st=box.querySelector('.stage');
st.addEventListener('touchstart',function(e){x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
st.addEventListener('touchend',function(e){if(x===null)return;var d=e.changedTouches[0].clientX-x;x=null;if(Math.abs(d)>45)show(i+(d<0?1:-1))},{passive:true});
})();
document.addEventListener('play',function(e){document.querySelectorAll('video').forEach(function(v){if(v!==e.target)v.pause()})},true);
/* Featured video: plays when scrolled into view, with sound where the browser allows it. */
(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('video[data-autoplay]').forEach(function(v){
 var btn=v.parentNode.querySelector('.sound'),visible=false,userPaused=false,autoPausing=false,blocked=false;
 function unmute(){if(!blocked)return;blocked=false;v.muted=false;btn.hidden=true;if(visible&&!userPaused)v.play()}
 function start(){v.muted=blocked=false;btn.hidden=true;var p=v.play();if(p)p.catch(function(){if(!visible)return;v.muted=blocked=true;v.play().then(function(){btn.hidden=false}).catch(function(){})})}
 new IntersectionObserver(function(es){visible=es[0].intersectionRatio>=.5;
  if(visible){if(!userPaused&&v.paused)start()}else if(!v.paused){autoPausing=true;v.pause()}},{threshold:[0,.5]}).observe(v);
 v.addEventListener('pause',function(){if(!autoPausing&&visible&&!v.ended)userPaused=true;autoPausing=false});
 v.addEventListener('play',function(){userPaused=false});
 v.addEventListener('ended',function(){userPaused=true});
 v.addEventListener('volumechange',function(){if(!v.muted){blocked=false;btn.hidden=true}});
 btn.addEventListener('click',unmute);
 ['click','keydown'].forEach(function(n){document.addEventListener(n,function(e){if(e.target!==v)unmute()})});
});
})();
