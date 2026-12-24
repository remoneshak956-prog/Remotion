/* Glass: the shine follows the pointer or finger; review cards also tilt toward it. */
(function(){
  var B='.btn,.lang,.wa,.soc,.rv-star,.chap-nav a',C='.rvs .tm,.rvs .rv-cta,#cmList .tm',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,on=null,down=null,t;
  function drop(c){if(!c)return;c.classList.remove('move');['--rx','--ry','--ty','--sc'].forEach(function(p){c.style.removeProperty(p)});if(on===c)on=null}
  function follow(e){
    var x=e.target.closest?e.target:null;if(!x)return;
    var c=x.closest(C),b=x.closest(B);
    if(on&&on!==c)drop(on);
    [c,b].forEach(function(n){if(!n)return;var r=n.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      n.style.setProperty('--gx',px*100+'%');n.style.setProperty('--gy',py*100+'%');
      if(n!==c)return;on=c;c.classList.add('move');if(calm)return;
      var touch=e.pointerType==='touch';
      c.style.setProperty('--rx',(.5-py)*(touch?9:7)+'deg');c.style.setProperty('--ry',(px-.5)*(touch?11:9)+'deg');
      c.style.setProperty('--ty',touch?'0px':'-6px');c.style.setProperty('--sc',touch?.975:1.015)})}
  function up(e){if(down){down.classList.remove('press');down=null}if(e.pointerType!=='mouse')drop(on);
    clearTimeout(t);t=setTimeout(function(){document.querySelectorAll('.rv.hold').forEach(function(r){r.classList.remove('hold')})},1200)}
  addEventListener('pointermove',follow,{passive:true});
  addEventListener('pointerdown',function(e){if(!e.target.closest)return;follow(e);down=e.target.closest(B);if(down)down.classList.add('press');
    var r=e.target.closest('.rv');if(r&&e.pointerType!=='mouse'){clearTimeout(t);r.classList.add('hold')}},{passive:true});
  addEventListener('pointerup',up,{passive:true});addEventListener('pointercancel',up,{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){drop(on)});
})();
