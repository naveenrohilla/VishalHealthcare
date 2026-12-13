(function(){
  const btn=document.getElementById('themeToggle');
  const sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  const moon='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
  function apply(t){
    document.documentElement.setAttribute('data-theme',t);
    if(!btn)return;
    btn.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(t==='dark'?sun:moon)+'</svg>';
    btn.setAttribute('aria-label',t==='dark'?'Switch to day mode':'Switch to night mode');
    btn.setAttribute('aria-pressed',String(t==='dark'));
  }
  let saved=null;
  try{saved=localStorage.getItem('vhl-theme');}catch(e){}
  apply(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  if(btn)btn.addEventListener('click',()=>{
    const t=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    apply(t);
    try{localStorage.setItem('vhl-theme',t);}catch(e){}
  });
  const toggle=document.querySelector('.menu-toggle'), menu=document.getElementById('menu');
  if(toggle&&menu){
    toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',open);});
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
  }
})();
