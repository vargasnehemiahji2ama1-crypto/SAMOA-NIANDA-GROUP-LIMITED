document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('sn-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Popping...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ POP!';b.style.background='var(--mint)';b.style.color='#fff';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background='';b.style.color=''},3000)},1500)})}
    // Colorful rising bubbles with shine + tiny sparkle stars
    const cv=document.getElementById('pop-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const palette=[
        {r:236,g:72,b:153},{r:168,g:85,b:247},{r:52,g:211,b:153},
        {r:56,g:189,b:248},{r:251,g:191,b:36},{r:249,g:115,b:22},
        {r:124,g:58,b:237}
    ];
    const bubbles=[];for(let i=0;i<30;i++){const c=palette[Math.floor(Math.random()*palette.length)];
    bubbles.push({x:Math.random()*w,y:h+Math.random()*200,r:Math.random()*12+4,vy:-(Math.random()*.4+.15),vx:(Math.random()-.5)*.12,o:Math.random()*.08+.02,phase:Math.random()*Math.PI*2,c})}
    const sparkles=[];for(let i=0;i<12;i++){sparkles.push({x:Math.random()*w,y:Math.random()*h,size:Math.random()*2+1,o:0,maxO:Math.random()*.12+.04,phase:Math.random()*Math.PI*2,speed:Math.random()*.02+.005})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.01;
    bubbles.forEach(b=>{b.x+=b.vx+Math.sin(t+b.phase)*.2;b.y+=b.vy;
    if(b.y<-b.r*2){b.y=h+b.r*2;b.x=Math.random()*w}
    const fl=.6+.4*Math.sin(t*2+b.phase);const a=b.o*fl;
    ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);
    const g=ctx.createRadialGradient(b.x-b.r*.3,b.y-b.r*.3,b.r*.1,b.x,b.y,b.r);
    g.addColorStop(0,`rgba(${b.c.r+40},${b.c.g+40},${b.c.b+40},${a})`);
    g.addColorStop(1,`rgba(${b.c.r},${b.c.g},${b.c.b},${a*.6})`);
    ctx.fillStyle=g;ctx.fill();
    ctx.beginPath();ctx.ellipse(b.x-b.r*.25,b.y-b.r*.3,b.r*.25,b.r*.15,-0.5,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${a*.3})`;ctx.fill()});
    sparkles.forEach(s=>{s.o=s.maxO*(.5+.5*Math.sin(t*3+s.phase));
    const sz=s.size*(.7+.3*Math.sin(t*4+s.phase));
    ctx.save();ctx.translate(s.x,s.y);ctx.rotate(t+s.phase);
    ctx.beginPath();ctx.moveTo(0,-sz);ctx.lineTo(sz*.3,0);ctx.lineTo(0,sz);ctx.lineTo(-sz*.3,0);ctx.closePath();
    ctx.fillStyle=`rgba(251,191,36,${s.o})`;ctx.fill();
    ctx.beginPath();ctx.moveTo(-sz,0);ctx.lineTo(0,-sz*.3);ctx.lineTo(sz,0);ctx.lineTo(0,sz*.3);ctx.closePath();
    ctx.fillStyle=`rgba(251,191,36,${s.o*.6})`;ctx.fill();
    ctx.restore()});
    requestAnimationFrame(dr)}dr()}
});
