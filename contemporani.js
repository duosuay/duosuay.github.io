// Animació d'entrada d'elements decoratius; el contingut és visible sense JS.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('animate-in');observer.unobserve(entry.target)}})},{threshold:.08});
 document.querySelectorAll('.show,.manifest h2,.portrait,.other-show').forEach(el=>observer.observe(el));
}
