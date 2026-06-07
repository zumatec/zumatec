// ZUMATEC - Scripts
(function(){
  // Mobile menu toggle
  const btn = document.querySelector('.btn-menu');
  const menu = document.querySelector('.menu');
  if(btn && menu){
    btn.addEventListener('click', ()=> menu.classList.toggle('open'));
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
  }

  // Active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },{threshold:.12});
    reveals.forEach(r=>io.observe(r));
  } else {
    reveals.forEach(r=>r.classList.add('visible'));
  }

  // Form -> WhatsApp
  const form = document.getElementById('form-orcamento');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = new FormData(form);
      const nome = data.get('nome') || '';
      const tel = data.get('telefone') || '';
      const email = data.get('email') || '';
      const servico = data.get('servico') || '';
      const msg = data.get('mensagem') || '';
      const texto = `Olá ZUMATEC! Gostaria de um orçamento.%0A%0A` +
        `*Nome:* ${nome}%0A`+
        `*Telefone:* ${tel}%0A`+
        `*E-mail:* ${email}%0A`+
        `*Serviço:* ${servico}%0A`+
        `*Mensagem:* ${msg}`;
      const url = `https://wa.me/244944906331?text=${texto}`;
      window.open(url,'_blank');
      const ok = form.querySelector('.form-msg');
      if(ok){ok.classList.add('ok');ok.textContent='Obrigado! A sua mensagem foi encaminhada para o WhatsApp.';}
      form.reset();
    });
  }

  // Smooth year
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
})();
