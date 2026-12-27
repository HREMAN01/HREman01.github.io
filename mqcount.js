/* منقذك: عداد زيارات بدون كوكيز (GoatCounter). يرسل اسم الصفحة أو اسم الأداة فقط، وما يرسل أي شي يكتبه الزائر.
   لعدم احتساب زياراتك: افتحي https://hreman01.github.io/?mine=1 مرة وحدة من كل جهاز (و ?mine=0 للإلغاء). */
(function(){
  var END='https://munqidhak.goatcounter.com/count';
  var m=/[?&]mine=([01])/.exec(location.search);
  try{ if(m)localStorage.setItem('mq_nocount',m[1]); if(localStorage.getItem('mq_nocount')==='1')return; }catch(e){}
  if(location.hostname!=='hreman01.github.io'||navigator.webdriver)return;
  function send(path,event){
    var q='?p='+encodeURIComponent(path)+'&rnd='+Math.random().toString(36).slice(2,8);
    if(event)q+='&e=true';
    else{
      q+='&t='+encodeURIComponent(document.title)+'&s='+screen.width+','+screen.height+','+(window.devicePixelRatio||1);
      try{var r=document.referrer&&new URL(document.referrer);if(r&&r.host!==location.host)q+='&r='+encodeURIComponent(r.origin)}catch(e){}
    }
    var i=new Image();i.referrerPolicy='no-referrer';i.src=END+q;
  }
  send(location.pathname,false);
  /* استخدام الأدوات: في الصفحة الرئيسية فقط، مرة لكل أداة في كل زيارة */
  if(!/^\/(index\.html)?$/.test(location.pathname))return;
  var done={};
  function used(ev){
    if(!ev.isTrusted||!ev.target.closest)return;
    var c=ev.target.closest('.card'); if(!c)return;
    var h=c.querySelector('h2,h3'); if(!h)return;
    var k=h.cloneNode(true); k.querySelectorAll('em,small,button,a').forEach(function(x){x.remove()});
    var n=k.textContent.trim().slice(0,60); if(!n||done[n])return;
    done[n]=1; send('أداة: '+n,true);
  }
  document.addEventListener('input',used,true);
  document.addEventListener('change',used,true);
})();
