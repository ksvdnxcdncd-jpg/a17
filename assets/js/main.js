(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var HAT={fed:['Fedora','A pinched crown adds height and angles.','M48 92h104 M60 92c0-34 12-52 40-52s40 18 40 52z'],bre:['Beret','Soft volume that sits low and relaxed.','M44 84c0-24 28-34 56-34s56 10 56 34c-30 10-82 10-112 0z'],clo:['Cloche','Hugs the head and frames the eyes.','M56 98c0-40 18-60 44-60s44 20 44 60c-28-6-60-6-88 0z'],wid:['Wide brim','A broad brim balances length and adds drama.','M24 92h152 M64 92c0-30 12-46 36-46s36 16 36 46z'],box:['Boater','A flat crown and crisp brim for structure.','M38 92h124 M66 92V58h68v34z'],pil:['Pillbox','A small, neat shape perched on top.','M78 76V58c0-8 44-8 44 0v18z'],bea:['Beanie','Close fitting warmth with a folded cuff.','M58 96c0-38 18-58 42-58s42 20 42 58z'],buc:['Bucket hat','A soft, sloping brim for casual days.','M42 100l18-50h80l18 50z']};
var FACE=[[46,56,['fed','wid','clo','bre']],[52,52,['fed','box','wid','pil']],[40,64,['wid','clo','bre','buc']],[50,54,['bre','clo','wid','buc']],[48,58,['clo','fed','box','bre']]];var OCC=[['fed','bre','buc','bea'],['pil','wid','clo','box'],['wid','box','buc','fed'],['bea','bre','fed','clo']];
var WHY=['balances the face','adds contrast to soft lines','softens strong angles','evens out a wider brow','frames the cheekbones'];var F=0,O=0;
function hf(){var f=FACE[F],sc={};Object.keys(HAT).forEach(function(k){sc[k]=0;var a=f[2].indexOf(k);if(a>=0)sc[k]+=4-a;var b=OCC[O].indexOf(k);if(b>=0)sc[k]+=4-b;});var top=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a];}).slice(0,3);
 $('hf-head').setAttribute('rx',f[0]);$('hf-head').setAttribute('ry',f[1]);var p=HAT[top[0]][2];$('hf-hat').setAttribute('d',p.indexOf(' M')>0?p.replace(/^M(\d+) (\d+)h(\d+) /,function(m,x,y,w){return 'M'+x+' '+(+y-4)+'h'+w+'v8h-'+w+'z ';}):p);
 $('hf-l').innerHTML=top.map(function(k,i){return '<div><b>'+(i===0?'★ ':'')+HAT[k][0]+'</b><span>'+HAT[k][1]+' It '+WHY[F]+'.</span></div>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('hf-l')){grp('hf-f',function(v){F=+v;},hf);grp('hf-o',function(v){O=+v;},hf);hf();}
function hsl(h){var r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),H=0,S=0,L=(mx+mn)/2;if(mx!==mn){var d=mx-mn;S=L>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;}return [H,S*100,L*100];}
function c(h,s,l){return 'hsl('+Math.round((h+360)%360)+','+Math.round(Math.max(0,Math.min(100,s)))+'%,'+Math.round(Math.max(5,Math.min(95,l)))+'%)';}
var C='#0F3D3E',M=0;function pb(){var x=hsl(C),h=x[0],s=x[1],l=x[2],P;
 if(M===0)P=[[c(h,s,l),'Hero'],[c(h,s*.8,l+18),'Lighter'],[c(h,s*.6,l+36),'Soft'],[c(h,s*.3,88),'Neutral'],[c(h,s*.5,Math.max(10,l-14)),'Deep']];
 else if(M===1)P=[[c(h,s,l),'Hero'],[c(h+180,s*.7,55),'Contrast'],[c(40,20,88),'Ivory'],[c(220,15,20),'Charcoal'],[c(h,s*.5,70),'Tint']];
 else P=[[c(h,s,l),'Hero'],[c(h+120,Math.max(55,s),55),'Pop one'],[c(h+240,Math.max(55,s),58),'Pop two'],[c(h+30,s,75),'Light'],[c(0,0,12),'Anchor']];
 $('pb-s').innerHTML=P.map(function(p){return '<div style="background:'+p[0]+'">'+p[1]+'</div>';}).join('');
 $('pb-top').setAttribute('fill',P[M===2?1:0][0]);$('pb-bot').setAttribute('fill',P[M===0?4:M===1?3:4][0]);$('pb-acc').setAttribute('fill',P[M===0?2:M===1?1:2][0]);$('pb-hat').setAttribute('fill',P[M===0?4:M===1?1:2][0]);
 $('pb-x').textContent=['Wear the hero on top with the deep shade below, and repeat the soft tone in a scarf.','Let the contrast shade appear twice, in a hat band and a belt, against ivory and charcoal.','Anchor the brights with the dark shade and keep one pop to accessories.'][M];}
if($('pb-s')){grp('pb-c',function(v){C=v;},pb);grp('pb-m',function(v){M=+v;},pb);pb();}
})();
