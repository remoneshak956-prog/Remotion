(function(){var D=document.documentElement,A='https://script.google.com/macros/s/AKfycbxZia6vmCkrg8fkcwE51wOxs_06viXFHP8Milz2wnlJDp_8Wk6qN7A9OtBt-F9cEQtVbQ/exec',P=(location.search.match(/[?&]theme=(light|dark)/)||[])[1],c={};
function set(t){D.dataset.theme=t==='light'?'light':'dark';var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#F5F7FA':'#000000'}
try{c=JSON.parse(localStorage.getItem('rm-site')||'{}')||{}}catch(e){}
set(P||c.theme||'DEFAULT_THEME');
if(Date.now()-(c.at||0)>120000)window.rmSite=fetch(A,{credentials:'omit'}).then(function(r){return r.json()}).then(function(j){var t=j.settings&&j.settings.theme||'DEFAULT_THEME';try{localStorage.setItem('rm-site',JSON.stringify({theme:t,at:Date.now()}))}catch(e){}if(!P)set(t);return j}).catch(function(){return null})})();
