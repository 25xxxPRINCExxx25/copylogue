(function(){
  var h=document.getElementById('site-header'),d=document.getElementById('drawer');
  if(h){addEventListener('scroll',function(){h.classList.toggle('scrolled',scrollY>24)},{passive:true});h.classList.toggle('scrolled',scrollY>24);}
  function setO(o){if(!d)return;d.classList.toggle('open',o);d.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':'';}
  var ob=document.getElementById('open'),cb=document.getElementById('close');
  if(ob)ob.onclick=function(){setO(true)};
  if(cb)cb.onclick=function(){setO(false)};
  document.querySelectorAll('.acc').forEach(function(b){b.onclick=function(){var e=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!e);if(b.nextElementSibling)b.nextElementSibling.classList.toggle('open',!e)}});

  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if('IntersectionObserver' in window){
    function settle(el){el.classList.add('in');setTimeout(function(){el.style.transitionDelay=''},900);}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){settle(e.target);io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('[data-stagger]').forEach(function(g){[].slice.call(g.children).forEach(function(k,i){k.style.transitionDelay=(i*80)+'ms'})});
    document.querySelectorAll('.rv,.h2r,.h1r').forEach(function(el,i){
      var dl=el.dataset.delay;el.style.transitionDelay=(dl!=null?+dl:0)+'ms';io.observe(el);
    });
    var bio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var f=e.target;f.style.width=(f.dataset.v||0)+'%';bio.unobserve(f)}})},{threshold:.4});
    document.querySelectorAll('.sp-bar__fill').forEach(function(f){bio.observe(f)});
  } else {
    document.querySelectorAll('.rv,.h2r,.h1r').forEach(function(el){el.classList.add('in');el.style.transitionDelay=''});
    document.querySelectorAll('.sp-bar__fill').forEach(function(f){f.style.width=(f.dataset.v||0)+'%'});
  }

  /* rupee formatting */
  function inr(n){
    n=Math.round(n);
    var s=String(n),last3=s.slice(-3),rest=s.slice(0,-3);
    if(rest)rest=rest.replace(/\B(?=(\d{2})+(?!\d))/g,',');
    return (rest?rest+',':'')+last3;
  }
  function shortInr(n){
    if(n>=10000000)return '₹'+(n/10000000).toFixed(2).replace(/\.00$/,'')+' crore';
    if(n>=100000)return '₹'+(n/100000).toFixed(2).replace(/\.00$/,'')+' lakh';
    return '₹'+inr(n);
  }
  window.spInr=inr;window.spShort=shortInr;

  var calc=document.getElementById('sp-calc');
  if(calc){
    var vis=calc.querySelector('#c-vis'),price=calc.querySelector('#c-price'),rate=calc.querySelector('#c-rate');
    var oVis=calc.querySelector('#o-vis'),oPrice=calc.querySelector('#o-price'),oRate=calc.querySelector('#o-rate');
    var today=calc.querySelector('#r-today'),plus=calc.querySelector('#r-plus'),lost=calc.querySelector('#r-lost'),year=calc.querySelector('#r-year');
    function up(){
      var v=+vis.value,p=+price.value,r=+rate.value;
      var b1=v*r/100,b2=v*(r+1)/100;
      oVis.textContent=inr(v);oPrice.textContent='₹'+inr(p);oRate.textContent=r;
      today.textContent=inr(Math.round(b1))+' buyers · ₹'+inr(b1*p)+'/mo';
      plus.textContent=inr(Math.round(b2))+' buyers · ₹'+inr(b2*p)+'/mo';
      var gap=(b2-b1)*p;
      lost.textContent=shortInr(gap)+' every month';
      year.textContent='That’s ₹'+inr(gap*12)+' a year, lost from people you’ve already paid to bring in.';

    }
    ['input','change'].forEach(function(ev){[vis,price,rate].forEach(function(el){el.addEventListener(ev,up)})});
    up();
  }
})();


/* count-up on the two score numbers, and a safety net for the reveal */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // reveal safety net: nothing stays hidden if the observer never fires
  setTimeout(function(){
    document.querySelectorAll('.rv:not(.in), .h2r:not(.in), .h1r:not(.in), .hl-i:not(.in)').forEach(function(el){
      el.classList.add('in'); el.style.transitionDelay='';
    });
  }, 2500);

  if (reduce || !('IntersectionObserver' in window)) return;
  var nums = document.querySelectorAll('.sp-proof .sp-proof__num');
  if (!nums.length) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      var m = el.textContent.match(/^(\d+)(.*)$/);
      if (!m) return;
      var target = +m[1], tail = m[2], t0 = 0, dur = 900;
      function step(t){
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + tail;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + tail;
      }
      setTimeout(function(){ step(performance.now()); }, 16);
      setTimeout(function(){ if (el.textContent !== target + tail) el.textContent = target + tail; }, 1700);
    });
  }, { threshold: .5 });
  nums.forEach(function(n){ io.observe(n); });
})();

/* tilt: the big split photographs lean toward the pointer, like the vortixly cards */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.sp-split__media .sp-fig').forEach(function(fig){
    var raf = 0, tx = 0, ty = 0;
    fig.style.transformStyle = 'preserve-3d';
    fig.style.willChange = 'transform';
    function apply(){
      raf = 0;
      fig.style.transform = 'perspective(1000px) rotateX(' + ty.toFixed(2) + 'deg) rotateY(' + tx.toFixed(2) + 'deg)';
    }
    fig.addEventListener('pointermove', function(e){
      var b = fig.getBoundingClientRect();
      var nx = (e.clientX - b.left) / b.width - .5, ny = (e.clientY - b.top) / b.height - .5;
      tx = nx * 5; ty = -ny * 4;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    fig.addEventListener('pointerleave', function(){
      tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(apply);
    });
  });
})();

/* parallax: the split photographs drift a little as the page moves */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var items = [].slice.call(document.querySelectorAll('.sp-split__media'));
  if (!items.length) return;
  var raf = 0;
  function apply(){
    raf = 0;
    var vh = innerHeight;
    items.forEach(function(el){
      var b = el.getBoundingClientRect();
      if (b.bottom < -200 || b.top > vh + 200) return;
      var d = (b.top + b.height / 2 - vh / 2) / vh;
      var y = Math.max(-20, Math.min(20, d * -26));
      el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });
  }
  function onScroll(){ if (!raf) raf = requestAnimationFrame(apply); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  apply();
})();

/* scroll-linked motion: parallax on every photograph, drift on the kickers, a red progress line */
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var imgs = [].slice.call(document.querySelectorAll('.sp-fig img, .sp-art__img img'));
  var rails = [].slice.call(document.querySelectorAll('.sp-rail__n, .sp-kicker'));
  var bar = document.querySelector('.sp-prog i');
  var tick = false;
  function frame(){
    var vh = innerHeight || 800, sy = pageYOffset || 0;
    imgs.forEach(function(img){
      var r = img.getBoundingClientRect();
      if (r.bottom < -240 || r.top > vh + 240) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.setProperty('--py', (p * -40).toFixed(1) + 'px');
    });
    rails.forEach(function(el){
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = 1 - Math.min(1, Math.max(0, r.top / vh));
      el.style.transform = 'translate3d(' + (p * 14).toFixed(1) + 'px,0,0)';
    });
    if (bar){
      var max = document.documentElement.scrollHeight - vh;
      bar.style.width = (max > 0 ? (sy / max) * 100 : 0).toFixed(2) + '%';
    }
    tick = false;
  }
  function onScroll(){ if (!tick){ tick = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();
})();
