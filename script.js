/* ========== EDIT HERE ========== */
var CONFIG = {
  name: "Liannah Isabelle",
  year: 2026, month: 12, day: 8,       // December 8, 2026
  hour: 11, minute: 0,                 // oras ng binyag (24h) - palitan mo
  photos: ["pic/pic1.png", "pic/pic2.png"] // dalawang picture, ilagay sa same folder
};
/* =============================== */
(function(){
  var $ = function(id){return document.getElementById(id)};

  // Name & date text
  $('babyName').textContent = CONFIG.name;
  document.title = CONFIG.name + "’s Christening";
  var target = new Date(CONFIG.year, CONFIG.month-1, CONFIG.day, CONFIG.hour, CONFIG.minute, 0);
  var pretty = target.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  var time = target.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  $('whenText').textContent = pretty + ' · ' + time;
  $('ceremonyTime').textContent = pretty + ', ' + time;

  // Photos (kapag hindi nahanap ang picture, mananatili ang emoji)
  ['p1','p2'].forEach(function(id,i){
    var src = CONFIG.photos[i]; if(!src) return;
    var im = new Image(); im.alt = CONFIG.name;
    im.onload = function(){ var box = $(id).querySelector('.pic'); box.innerHTML=''; box.appendChild(im); };
    im.src = src;
  });

  // Countdown
  var prev = {};
  function set(id,v){var el=$(id); if(prev[id]!==v){el.textContent=v; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); prev[id]=v;}}
  function tick(){
    var diff = target - new Date();
    if(diff <= 0){ $('count').style.display='none'; $('done').style.display='block'; return false; }
    set('d', Math.floor(diff/864e5));
    set('h', Math.floor(diff/36e5)%24);
    set('m', Math.floor(diff/6e4)%60);
    set('s', Math.floor(diff/1e3)%60);
    return true;
  }
  if(tick()){ var t=setInterval(function(){ if(!tick()) clearInterval(t); },1000); }

  // Stars
  for(var i=0;i<26;i++){
    var s=document.createElement('span');
    s.className='star'; s.textContent = i%3 ? '✦' : '♡';
    s.style.left=Math.random()*100+'%'; s.style.top=Math.random()*100+'%';
    s.style.fontSize=(8+Math.random()*14)+'px'; s.style.animationDelay=(Math.random()*3)+'s';
    $('sky').appendChild(s);
  }

  // Hearts burst
  function hearts(x,y,n){
    for(var i=0;i<n;i++){
      var h=document.createElement('div'); h.className='heart';
      h.textContent=['💗','🎀','💖','⭐'][i%4];
      h.style.left=(x+(Math.random()*120-60))+'px'; h.style.top=(y+(Math.random()*30-15))+'px';
      h.style.animationDelay=(Math.random()*.3)+'s';
      document.body.appendChild(h);
      setTimeout(function(el){el.remove()},2300,h);
    }
  }
  ['p1','p2'].forEach(function(id){ $(id).addEventListener('click',function(e){hearts(e.clientX,e.clientY,10)}); });

  // Envelope open
  var env=$('envBtn'), opened=false;
  function openEnv(){
    if(opened) return; opened=true;
    env.classList.add('open'); $('hint').style.visibility='hidden';
    var r=env.getBoundingClientRect(); hearts(r.left+r.width/2, r.top+r.height/2, 14);
    setTimeout(function(){
      $('env').classList.add('gone'); document.body.classList.remove('locked');
      window.scrollTo(0,0);
    }, 2300);
  }
  env.addEventListener('click',openEnv);
  env.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' ') openEnv(); });
})();
