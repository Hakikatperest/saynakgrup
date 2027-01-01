(function(){
var d=document,h=d.documentElement,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* mobil menü */
var u=d.querySelector('.ust'),m=d.querySelector('.men');
function kapat(){u.classList.remove('acik');m.setAttribute('aria-expanded','false')}
m.addEventListener('click',function(){m.setAttribute('aria-expanded',u.classList.toggle('acik'))});
u.querySelector('nav').addEventListener('click',function(e){if(e.target.closest('a'))kapat()});
d.addEventListener('click',function(e){if(!u.contains(e.target))kapat()});
d.addEventListener('keydown',function(e){if(e.key==='Escape')kapat()});
/* kapak geçişi */
var k=d.querySelector('.kapak'),s=k?[].slice.call(k.querySelectorAll('.sl')):[];
if(s.length>1){
 var i=0,z,dur=false;
 function git(n){s[i].classList.remove('on');i=(n+s.length)%s.length;var g=s[i].querySelector('img[loading]');if(g)g.loading='eager';s[i].classList.add('on');kur()}
 function kur(){clearTimeout(z);if(!az&&!dur)z=setTimeout(function(){d.hidden?kur():git(i+1)},7000)}
 k.querySelector('.geri').addEventListener('click',function(){dur=true;git(i-1)});
 k.querySelector('.ileri').addEventListener('click',function(){dur=true;git(i+1)});
 k.addEventListener('focusin',function(){dur=true;clearTimeout(z)});
 var x0=null;k.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
 k.addEventListener('touchend',function(e){if(x0===null)return;var f=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(f)>50){dur=true;git(i+(f<0?1:-1))}},{passive:true});
 kur();
}
/* üst üste binen kartlar: alttaki kart küçülüp kararır */
var p=[].slice.call(d.querySelectorAll('.pk'));
if(p.length>1&&!az){
 var b=false,hes=function(){b=false;for(var j=0;j<p.length-1;j++){var a=p[j].offsetHeight,t=p[j+1].getBoundingClientRect().top-parseFloat(getComputedStyle(p[j]).top);p[j].style.setProperty('--p',Math.max(0,Math.min(1,1-t/a)).toFixed(3))}};
 addEventListener('scroll',function(){if(!b){b=true;requestAnimationFrame(hes)}},{passive:true});hes();
}
/* fotoğrafı büyüt */
var f=d.querySelectorAll('a[data-buyut]');
if(f.length&&window.HTMLDialogElement){
 var g=d.createElement('dialog');g.className='bf';g.setAttribute('aria-label','Büyük fotoğraf');
 g.innerHTML='<img alt=""><button class="dg dg-a" type="button">Kapat</button>';d.body.appendChild(g);
 f.forEach(function(a){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey)return;e.preventDefault();var r=g.querySelector('img');r.src=a.href;r.alt=a.querySelector('img').alt;g.showModal()})});
 g.addEventListener('click',function(){g.close()});
}

/* ---- hareket katmanı ---- */
var L=[].slice.call(d.querySelectorAll('.ust,.dock')),fare=matchMedia('(hover:hover) and (pointer:fine)').matches;
function isik(x,y){L.forEach(function(e){var r=e.getBoundingClientRect();e.style.setProperty('--x',Math.max(-60,Math.min(r.width+60,x-r.left))+'px');e.style.setProperty('--y',Math.max(-30,Math.min(r.height+30,y-r.top))+'px')})}
if(fare&&!az){var bek=false;addEventListener('pointermove',function(e){if(bek)return;bek=true;requestAnimationFrame(function(){bek=false;isik(e.clientX,e.clientY)})},{passive:true})}
if(az||!window.IntersectionObserver)return;
h.classList.add('hr-on');
function q(x){return [].slice.call(d.querySelectorAll(x))}
function asagida(e){return e.getBoundingClientRect().top>innerHeight*.92}
var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.bottom<0){e.target.classList.add('hr-g');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -7% 0px'});
/* başlıklar: kelime kelime (ekranda ilk görünen başlığa ve h1'e dokunulmaz) */
q('main h2,.ilt h2,.pk h3').forEach(function(e){if(e.closest('.pn')||e.children.length||!asagida(e))return;
 var t=e.textContent.trim().split(/\s+/);e.textContent='';t.forEach(function(w,i){if(i)e.appendChild(d.createTextNode(' '));var a=d.createElement('span'),b=d.createElement('span');a.className='hr-w';b.textContent=w;b.style.setProperty('--i',i);a.appendChild(b);e.appendChild(a)});io.observe(e)});
/* metin ve satırlar: kardeşler sırayla */
q('.hak-y>:not(h2),.pk p,.isler dl>div,.sira li,.akis-s>:not(h2),.soru details,.sat .y>:not(h2),.ara>p,.ilt-g>*,.grup p').forEach(function(e){if(!asagida(e))return;
 var k=[].slice.call(e.parentNode.children).indexOf(e);e.style.setProperty('--i',e.matches('.hak-y>*,.sat .y>*,.akis-s>*')?Math.max(0,k-1):e.matches('.sira li')?k:0);e.classList.add('hr-y');io.observe(e)});
/* fotoğraflar: perde */
q('.hak-g,.sat,.akis-g figure,.izg figure').forEach(function(e){if(!asagida(e))return;var s=e.matches('.sat')?e.querySelectorAll('figure'):e.matches('.hak-g')?e.children:e.querySelectorAll('a');
 [].forEach.call(s,function(x,i){x.classList.add('hr-f');x.style.setProperty('--i',e.matches('.izg figure')?[].indexOf.call(e.parentNode.children,e)%2:i*2)});e.classList.add('hr-k');io.observe(e)});
/* kaydırmaya bağlı derinlik */
var P=q('.hak-g .b img,.sat img,.akis-g img,.pk picture img'),kp=d.querySelector('.kapak'),kr=d.querySelector('.ilt .kure'),il=d.querySelector('.ilt'),bk=false;
P.forEach(function(e){e.classList.add('hr-p')});
function ak(){bk=false;var H=innerHeight,y=scrollY;
 P.forEach(function(e){var r=e.closest('figure,.b,.pk').getBoundingClientRect();if(r.bottom<-100||r.top>H+100)return;e.style.setProperty('--py',((r.top+r.height/2-H/2)/H*-r.height*.07).toFixed(1)+'px')});
 if(kp&&y<H)kp.style.setProperty('--ky',(y*.26).toFixed(1)+'px');
 var r=il.getBoundingClientRect();if(r.top<H){var o=(H-r.top)/H;kr.style.setProperty('--ky',((1-o)*170).toFixed(1)+'px');kr.style.setProperty('--kd',((1-o)*-16).toFixed(2)+'deg')}
 if(!fare){var m=h.scrollHeight-H,p=m>0?y/m:0;L.forEach(function(e){e.style.setProperty('--x',(8+p*84).toFixed(1)+'%')})}}
addEventListener('scroll',function(){if(!bk){bk=true;requestAnimationFrame(ak)}},{passive:true});addEventListener('resize',ak);ak();
})();
