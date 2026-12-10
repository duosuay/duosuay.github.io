// Duo Suay — menú del mòbil, comú a totes les pàgines
(function(){
  var m = document.querySelector('.fam-menu'); if (!m) return;
  var b = m.querySelector('.fam-boto');
  b.onclick = function(){ var o = m.classList.toggle('obert'); b.setAttribute('aria-expanded', o); };
  m.querySelectorAll('ul a').forEach(function(a){ a.addEventListener('click', function(){ m.classList.remove('obert'); b.setAttribute('aria-expanded', false); }); });
})();
