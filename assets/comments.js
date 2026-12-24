/* Client comments: home strip, /reviews/ page and /reviews/manage/. Backend: tools/comments-backend.gs */
(function(){
  var API='https://script.google.com/macros/s/AKfycbxZia6vmCkrg8fkcwE51wOxs_06viXFHP8Milz2wnlJDp_8Wk6qN7A9OtBt-F9cEQtVbQ/exec';
  var $=function(s){return document.querySelector(s)};
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function mem(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  function get(){var first=window.rmSite;window.rmSite=null;return (first||Promise.resolve(null)).then(function(j){return j||fetch(API,{credentials:'omit'}).then(function(r){return r.json()})}).then(function(j){if(!j.ok)throw 0;mem('rm-comments',JSON.stringify(j.items));return j.items})}
  function post(b){return fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(function(r){return r.json()})}
  function cached(){try{return JSON.parse(mem('rm-comments')||'[]')||[]}catch(e){return[]}}
  function stars(n){var s=el('span','stars','★★★★★'.slice(0,n));s.setAttribute('role','img');s.setAttribute('aria-label',n+' / 5');return s}
  function card(c,copy){
    var a=el('article','tm');if(copy)a.setAttribute('aria-hidden','true');
    if(c.stars)a.appendChild(stars(c.stars));
    var p=el('p',0,c.text);p.dir='auto';a.appendChild(p);
    var w=el('div','who'),ini=c.name==='Unknown'?'?':c.name.split(/\s+/).slice(0,2).map(function(x){return Array.from(x)[0]||''}).join('');
    w.appendChild(el('span','av',ini.toUpperCase()));var d=el('div');d.appendChild(el('b',0,c.name));if(c.company)d.appendChild(el('span',0,c.company));
    w.appendChild(d);a.appendChild(w);return a}

  /* home: moves right to left once there are three or more */
  var home=$('#rvLive');
  function strip(items){
    if(!home)return;home.textContent='';home.hidden=!items.length;home.dataset.n=items.length;if(!items.length)return;
    if(items.length<3){home.className='';items.forEach(function(c){home.appendChild(card(c))});return}
    home.className='rv';home.tabIndex=0;var tr=el('div','rv-track'),half=[];while(half.length<6)half=half.concat(items);
    tr.style.setProperty('--rvt',half.length*7+'s');
    half.concat(half).forEach(function(c,i){tr.appendChild(card(c,i>=items.length))});home.appendChild(tr)}
  if(home){var old=cached();strip(old);
    var go=function(){get().then(function(n){if(JSON.stringify(n)!==JSON.stringify(old))strip(n)}).catch(function(){})};
    if('IntersectionObserver' in window&&$('#reviews')){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();go()}},{rootMargin:'1500px'});io.observe($('#reviews'))}else go()}

  /* /reviews/ : form + published comments */
  var form=$('#cmForm'),list=$('#cmList');
  function paint(items){list.textContent='';items.forEach(function(c){list.appendChild(card(c))});$('#cmAll').hidden=!items.length}
  if(form){
    var h=(location.hash.match(/i=([\w-]+)/)||[])[1],inv=h;
    try{if(h){sessionStorage.setItem('rm-inv',h);history.replaceState(null,'',location.pathname)}else inv=sessionStorage.getItem('rm-inv')||''}catch(e){}
    paint(cached());get().then(paint).catch(function(){});
    var msg=$('#cmMsg'),btn=form.querySelector('button[type=submit]');
    form.addEventListener('submit',function(ev){ev.preventDefault();
      var f=new FormData(form),b={action:'add',invite:inv||'',name:(f.get('name')||'').trim().length>1?f.get('name'):'Unknown',text:f.get('text'),stars:f.get('stars')||0,website:f.get('website')};
      btn.disabled=true;msg.className='msg';msg.textContent='Sending… · جارٍ الإرسال…';
      post(b).then(function(r){
        if(!r.ok)throw r.error;
        form.hidden=true;msg.className='msg ok';
        msg.textContent=r.live?'Thank you! Your comment is now on the site. · شكراً لك! تعليقك ظهر الآن على الموقع.':'Thank you! Your comment was received and will appear after a quick check. · شكراً لك! وصل تعليقك وسيظهر بعد مراجعة سريعة.';
        get().then(paint).catch(function(){});
      }).catch(function(e){btn.disabled=false;msg.className='msg bad';
        msg.textContent=e==='missing'?'Please write a comment first. · اكتب تعليقك أولاً من فضلك.':'It did not send. Check your connection and press Publish again. · لم يتم الإرسال. تأكد من الاتصال ثم اضغط نشر مرة أخرى.'})})}

  /* /reviews/manage/ : show, hide or delete */
  var man=$('#mgList');
  if(man){
    var en=/[?&]lang=en/.test(location.search),L=function(a,e){return en?e:a},D=document.documentElement;
    if(en){D.lang='en';D.dir='ltr';document.querySelectorAll('[data-en]').forEach(function(x){x.textContent=x.dataset.en})}
    if(window.self!==window.top){D.classList.add('emb');try{var fr=window.frameElement;if(fr&&window.ResizeObserver)new ResizeObserver(function(){fr.style.height=Math.ceil(document.body.getBoundingClientRect().height)+4+'px'}).observe(document.body)}catch(e){}}
    var k=(location.hash.match(/k=([\w-]+)/)||[])[1]||mem('rm-admin')||'',st=$('#mgMsg'),kf=$('#mgKey');
    var lm=$('#lkMsg'),looks=document.querySelectorAll('.look');
    var look=function(t){looks.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.look===t)});mem('rm-site',JSON.stringify({theme:t,at:Date.now()}))};
    looks.forEach(function(b){b.onclick=function(){var t=b.dataset.look;looks.forEach(function(x){x.disabled=true});lm.className='msg';lm.textContent=L('جارٍ التغيير…','Changing…');
      post({action:'theme',theme:t,key:k}).then(function(r){if(!r.ok||!r.settings)throw 0;look(r.settings.theme);lm.className='msg ok';lm.textContent=t==='light'?L('تم. الموقع فاتح الآن لكل الزوار.','Done. Every visitor now sees the light site.'):L('تم. الموقع داكن الآن لكل الزوار.','Done. Every visitor now sees the dark site.')})
      .catch(function(){lm.className='msg bad';lm.textContent=L('لم يتم التغيير. حاول مرة أخرى.','It did not change. Try again.')}).then(function(){looks.forEach(function(x){x.disabled=false})})}});
    var ask=function(m){st.textContent=m;kf.hidden=false};
    var draw=function(items){man.textContent='';st.textContent='';$('#mgCount').textContent=items.length?L('العدد: ','Total: ')+items.length:L('لا توجد تعليقات بعد.','No comments yet.');
      items.forEach(function(c){var w=el('div','mg'+(c.s?'':' off'));w.appendChild(card({name:c.n,company:c.c,text:c.x,stars:c.r}));
        var b=el('div','row'),t=el('button','btn btn-sm'+(c.s?' btn-ghost':''),c.s?L('إخفاء','Hide'):L('إظهار على الموقع','Show on the site')),d=el('button','btn btn-sm btn-ghost',L('حذف','Delete'));
        b.appendChild(el('span','state',(c.s?L('ظاهر','Live'):L('مخفي','Hidden'))+' · '+new Date(c.t).toLocaleDateString('en-GB')));
        t.onclick=function(){t.disabled=true;act({action:'set',id:c.id,show:!c.s})};
        d.onclick=function(){if(!d.dataset.sure){d.dataset.sure=1;d.textContent=L('متأكد؟ اضغط للحذف النهائي','Sure? Tap to delete for good');return}d.disabled=true;act({action:'remove',id:c.id})};
        b.appendChild(t);b.appendChild(d);w.appendChild(b);man.appendChild(w)})};
    var act=function(b){b.key=k;return post(b).then(function(r){if(!r.ok)throw r.error;if(r.invite){
        var u=location.origin+'/reviews/#i='+r.invite;$('#mgLink').value=u;$('#mgBox').hidden=false;kf.hidden=true;mem('rm-admin',k);$('#mgLook').hidden=false;look(r.settings&&r.settings.theme||'dark');
        $('#mgWa').href='https://wa.me/?text='+encodeURIComponent('أهلاً 👋\nيهمني رأيك في الشغل معايا. اكتبه هنا في أقل من دقيقة، وهيظهر على موقعي. الاسم اختياري:\n'+u)}
        draw(r.items)}).catch(function(e){e==='key'?ask(L('الرابط غير صحيح. الصقه كاملاً.','That link is not right. Paste the whole link.')):st.textContent=L('تعذّر الاتصال. حدّث الصفحة وحاول مرة أخرى.','Could not connect. Refresh and try again.')})};
    kf.addEventListener('submit',function(ev){ev.preventDefault();var v=kf.elements.k.value.trim();k=(v.match(/k=([\w-]+)/)||[])[1]||v;st.textContent=L('جارٍ الفتح…','Opening…');act({action:'all'})});
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    if(!k)ask('');else{st.textContent=L('جارٍ التحميل…','Loading…');act({action:'all'})}
    $('#mgCopy').onclick=function(){var i=$('#mgLink'),b=this;i.select();(navigator.clipboard?navigator.clipboard.writeText(i.value):Promise.reject()).catch(function(){document.execCommand('copy')}).then(function(){b.textContent=L('تم النسخ','Copied')})}}
})();
