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
})();
