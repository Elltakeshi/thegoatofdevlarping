(function(){
  var clock=document.getElementById('clock');
  function tick(){var d=new Date();clock.textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(function(n){return String(n).padStart(2,'0')}).join(':')}
  tick();setInterval(tick,1000);
  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});items.forEach(function(item){observer.observe(item)})}else{items.forEach(function(item){item.classList.add('visible')})}
})();
