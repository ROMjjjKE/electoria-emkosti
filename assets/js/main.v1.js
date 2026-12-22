
(function(){
  'use strict';
  var dr=document.querySelector('.drawer'), op=document.querySelector('.tb__btn'), cl=document.querySelector('.drawer__x');
  var last=null;
  function setO(on){
    if(!dr) return;
    if(on){ dr.setAttribute('data-open',''); document.body.classList.add('lock'); last=op; if(cl) cl.focus(); }
    else { dr.removeAttribute('data-open'); document.body.classList.remove('lock'); if(last) last.focus(); }
  }
  if(op) op.addEventListener('click',function(){ setO(true); });
  if(cl) cl.addEventListener('click',function(){ setO(false); });
  if(dr) dr.addEventListener('click',function(e){ if(e.target===dr) setO(false); });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && dr && dr.hasAttribute('data-open')) setO(false);
    if(e.key==='Tab' && dr && dr.hasAttribute('data-open')){
      var f=dr.querySelectorAll('a,button'); if(!f.length) return;
      var a=f[0], z=f[f.length-1];
      if(e.shiftKey && document.activeElement===a){ e.preventDefault(); z.focus(); }
      else if(!e.shiftKey && document.activeElement===z){ e.preventDefault(); a.focus(); }
    }
  });

  var fig=document.getElementById('c-fig');
  if(!fig) return;
  var S={shape:'cyl', d:1000, h:1500, t:2};
  var DENS=7.93;
  var elD=document.getElementById('c-d'), elH=document.getElementById('c-h');
  var vD=document.getElementById('c-dv'), vH=document.getElementById('c-hv');
  var oV=document.getElementById('c-vol'), oS=document.getElementById('c-sur'), oM=document.getElementById('c-mass');

  function num(x){
    var s=Math.round(x*100)/100;
    var p=s.toFixed(2).split('.');
    return p[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ')+(p[1]==='00'?'':','+p[1]);
  }
  function calc(){
    var d=S.d/1000, h=S.h/1000, V, A;
    if(S.shape==='cyl'){ V=Math.PI*d*d/4*h; A=Math.PI*d*h+2*(Math.PI*d*d/4); }
    else { V=d*d*h; A=2*d*d+4*d*h; }
    return {lit:V*1000, sqm:A, kg:A*S.t*DENS};
  }
  function draw(){
    var k=Math.min(210/S.d, 190/S.h);
    var w=S.d*k, h=S.h*k, cx=160, cy=150;
    var topY=cy-h/2, ry=Math.max(8, w/4);
    var s='<svg viewBox="0 0 320 300" role="img" aria-label="Эскиз ёмкости">';
    s+='<line x1="20" y1="282" x2="300" y2="282" stroke="rgba(255,255,255,.18)" stroke-width="1"/>';
    if(S.shape==='cyl'){
      s+='<path d="M'+(cx-w/2)+' '+topY+' L'+(cx-w/2)+' '+(topY+h)+' A'+(w/2)+' '+ry+' 0 0 0 '+(cx+w/2)+' '+(topY+h)+' L'+(cx+w/2)+' '+topY+' Z" fill="rgba(29,78,216,.28)" stroke="#8FB0F0" stroke-width="2"/>';
      s+='<ellipse cx="'+cx+'" cy="'+topY+'" rx="'+(w/2)+'" ry="'+ry+'" fill="rgba(255,255,255,.10)" stroke="#8FB0F0" stroke-width="2"/>';
    } else {
      s+='<rect x="'+(cx-w/2)+'" y="'+topY+'" width="'+w+'" height="'+h+'" rx="4" fill="rgba(29,78,216,.28)" stroke="#8FB0F0" stroke-width="2"/>';
      s+='<line x1="'+(cx-w/2)+'" y1="'+(topY+8)+'" x2="'+(cx+w/2)+'" y2="'+(topY+8)+'" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>';
    }
    s+='<line x1="'+(cx-w/2-14)+'" y1="'+(topY+h)+'" x2="'+(cx+w/2+14)+'" y2="'+(topY+h)+'" stroke="rgba(255,255,255,.35)" stroke-width="1" stroke-dasharray="4 4"/>';
    s+='<text x="'+cx+'" y="'+(topY+h+22)+'" text-anchor="middle" font-family="Inter Tight,sans-serif" font-size="13" fill="#C6D2DE">'+(S.shape==='cyl'?'Ø ':'ширина ')+S.d+' мм</text>';
    s+='<line x1="'+(cx+w/2+22)+'" y1="'+topY+'" x2="'+(cx+w/2+22)+'" y2="'+(topY+h)+'" stroke="#8FB0F0" stroke-width="1.2"/>';
    s+='<line x1="'+(cx+w/2+18)+'" y1="'+topY+'" x2="'+(cx+w/2+26)+'" y2="'+topY+'" stroke="#8FB0F0" stroke-width="1.2"/>';
    s+='<line x1="'+(cx+w/2+18)+'" y1="'+(topY+h)+'" x2="'+(cx+w/2+26)+'" y2="'+(topY+h)+'" stroke="#8FB0F0" stroke-width="1.2"/>';
    s+='<text x="'+(cx+w/2+34)+'" y="'+(cy+4)+'" font-family="Inter Tight,sans-serif" font-size="13" fill="#8FB0F0">'+S.h+'</text>';
    s+='<text x="20" y="30" font-family="Inter Tight,sans-serif" font-size="12" fill="#8394A2">'+(S.shape==='cyl'?'цилиндрическая':'прямоугольная')+' · '+S.t+' мм</text>';
    s+='</svg>';
    fig.innerHTML=s;
  }
  function upd(){
    var r=calc();
    oV.textContent=(r.lit>=1000? num(r.lit/1000)+' м³' : num(r.lit)+' л');
    oS.textContent=num(r.sqm)+' м²';
    oM.textContent=num(r.kg)+' кг';
    vD.textContent=S.d+' мм'; vH.textContent=S.h+' мм';
    draw();
  }
  [].forEach.call(document.querySelectorAll('#c-shape button'),function(b){
    b.addEventListener('click',function(){
      S.shape=b.getAttribute('data-v');
      [].forEach.call(document.querySelectorAll('#c-shape button'),function(x){ x.setAttribute('aria-pressed', x===b?'true':'false'); });
      upd();
    });
  });
  [].forEach.call(document.querySelectorAll('#c-t button'),function(b){
    b.addEventListener('click',function(){
      S.t=+b.getAttribute('data-v');
      [].forEach.call(document.querySelectorAll('#c-t button'),function(x){ x.setAttribute('aria-pressed', x===b?'true':'false'); });
      upd();
    });
  });
  elD.addEventListener('input',function(){ S.d=+elD.value; upd(); });
  elH.addEventListener('input',function(){ S.h=+elH.value; upd(); });
  upd();
})();
