/* منقذك — حالات النتائج، السجل، التصدير */
(function(){
var L=function(a,e){return document.documentElement.lang==='en'?e:a};
var ST={ok:['مؤهل / ملتزم','Eligible / compliant','#1F6B52','#E4F2EC'],no:['غير مؤهل / غير ملتزم','Not eligible / non-compliant','#A8291F','#F9E4E2'],chk:['يحتاج مراجعة','Needs review','#8A5A0B','#F8EEDB'],na:['غير منطبق','Not applicable','#55506A','#ECEAF2']};
function verdict(title,s,why,label){var t=ST[s];return '<div data-s="'+s+'" style="margin-top:12px;border-radius:12px;padding:12px 14px;background:'+t[3]+';color:'+t[2]+'"><div style="font-size:13px">'+title+'</div><div style="font-size:19px;font-weight:700">'+(label||L(t[0],t[1]))+'</div>'+(why&&why.length?'<div style="font-size:13px">'+why.join('<br>')+'</div>':'')+'</div>'}
var KEY='mq-log';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,50)));return true}catch(e){return false}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function clean(s){return String(s).replace(/\s*\n\s*/g,' ').trim()}
function lines(s){return String(s).trim().replace(/\s*\n\s*/g,'\n')}
function collect(card,outs){var rows=[],res=0;
 card.querySelectorAll('label').forEach(function(l){var f=l.querySelector('input,select');if(!f||!l.offsetParent)return;
  var v=f.type==='checkbox'?(f.checked?'نعم':''):f.tagName==='SELECT'?(f.options[f.selectedIndex]||{}).text:f.value;
  if(!v)return;var c=l.cloneNode(true);c.querySelectorAll('input,select').forEach(function(x){x.remove()});rows.push([clean(c.textContent),v])});
 outs.forEach(function(q){card.querySelectorAll(q).forEach(function(o){
  o.querySelectorAll('.row,.big,[data-s],[data-line]').forEach(function(r){res++;var k=r.children;
   if(r.hasAttribute('data-s'))rows.push([clean(k[0].innerText),clean([].slice.call(k,1).map(function(x){return x.innerText}).join(' - '))]);
   else if(k.length>1)rows.push([clean(k[0].innerText),lines(k[1].innerText)]);else rows.push(['',clean(r.innerText)])})})});
 return res?rows:null}
function csv(rows){return '\ufeff'+rows.map(function(r){return r.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return '"'+c.replace(/"/g,'""')+'"'}).join(',')}).join('\r\n')}
function table(title,rows){return '<h2>'+esc(title)+'</h2><p>'+new Date().toLocaleString('ar-SA-u-ca-gregory-nu-latn')+' — منقذك · EMAN HR</p><table>'+rows.map(function(r){var v=String(r[1]).split('\n'),h=v.map(function(x){return '<div><bdi>'+esc(x)+'</bdi></div>'}).join('');return r[0]?'<tr><th>'+esc(r[0])+'</th><td>'+h+'</td></tr>':'<tr><td colspan="2">'+h+'</td></tr>'}).join('')+'</table><p>نتيجة استرشادية، والمرجع النص النظامي والمنصة الرسمية.</p>'}
var css=document.createElement('style');css.textContent='.mqk{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.mqk button{font:inherit;font-size:13px;border:1px solid #D9D3E8;background:#fff;color:#2A2338;border-radius:20px;padding:6px 12px}.mqk-note{font-size:12px;opacity:.75;margin-top:6px}.mqk-msg{font-size:13px;margin:6px 0;color:#8A5A0B}.mqk-log{font-size:12px;width:100%}#mqprint{display:none}@media print{body.mqp>*:not(#mqprint){display:none!important}body.mqp #mqprint{display:block!important;direction:rtl;color:#000;background:#fff}#mqprint table{width:100%;border-collapse:collapse;font-size:12px}#mqprint th,#mqprint td{border:1px solid #999;padding:5px 7px;text-align:right}@page{size:A4;margin:14mm}}';document.head.appendChild(css);
function attach(card,name,outs){
 if(!card||card.dataset.mqk)return;card.dataset.mqk=1;
 var bar=document.createElement('div');card.after(bar);bar.className='mqk-wrap';
 bar.innerHTML='<div class="mqk"><button type="button" data-a="save">حفظ في السجل</button><button type="button" data-a="pdf">PDF</button><button type="button" data-a="xls">تصدير Excel (ملف CSV)</button><button type="button" data-a="log">السجل</button></div><div class="mqk-note">السجل محفوظ على هذا الجهاز وفي هذا المتصفح فقط، ومسح بيانات المتصفح يمسحه. ملف CSV يفتح في Excel.</div><div class="mqk-msg" aria-live="polite"></div><div class="mqk-log" hidden></div>';
 var msg=bar.querySelector('.mqk-msg'),log=bar.querySelector('.mqk-log');
 function mine(){return load().filter(function(x){return x.t===name})}
 function show(){log.innerHTML=mine().map(function(x){return '<details><summary>'+esc(x.d)+'</summary>'+x.r.map(function(r){return '<div>'+esc(r[0])+': '+esc(r[1])+'</div>'}).join('')+'</details>'}).join('')||'ما فيه حسابات محفوظة.';if(mine().length)log.innerHTML+='<div class="mqk"><button type="button" data-a="clr">مسح سجل هذه الأداة</button></div>'}
 bar.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;msg.textContent='';
  if(a==='log'){log.hidden=!log.hidden;show();return}
  if(a==='clr'){save(load().filter(function(x){return x.t!==name}));show();return}
  var rows=collect(card,outs);if(!rows){msg.textContent='البيانات ناقصة: ما فيه نتيجة للحفظ أو التصدير.';return}
  if(a==='save'){var all=load();all.unshift({t:name,d:new Date().toLocaleString('ar-SA-u-ca-gregory-nu-latn'),r:rows});msg.textContent=save(all)?'انحفظ على هذا الجهاز فقط.':'المتصفح منع الحفظ.';if(!log.hidden)show()}
  if(a==='xls'){var u=document.createElement('a');u.href=URL.createObjectURL(new Blob([csv(rows)],{type:'text/csv;charset=utf-8'}));u.download=name+'.csv';document.body.appendChild(u);u.click();u.remove()}
  if(a==='pdf'){var p=document.getElementById('mqprint');if(!p){p=document.createElement('div');p.id='mqprint';document.body.appendChild(p)}p.innerHTML=table(name,rows);document.body.classList.add('mqp');window.print();setTimeout(function(){document.body.classList.remove('mqp')},500)}})}
window.MQ={verdict:verdict,attach:attach,collect:collect,csv:csv};
})();
