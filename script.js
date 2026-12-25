const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>{
  const open=menu.classList.toggle('open');
  menu.setAttribute('aria-expanded',open);
  document.querySelector('.nav')?.classList.toggle('menu-open',open);
});
document.querySelectorAll('.filters button').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelector('.filters .active')?.classList.remove('active');
    button.classList.add('active');
    document.querySelectorAll('.product').forEach(product=>{
      product.hidden=button.dataset.filter!=='all'&&product.dataset.category!==button.dataset.filter;
    });
  });
});

document.querySelectorAll('[data-nav-filter]').forEach(link=>{
  link.addEventListener('click',()=>{
    const filter=document.querySelector(`.filters [data-filter="${link.dataset.navFilter}"]`);
    filter?.click();
  });
});

document.querySelectorAll('[data-gallery-message]').forEach(button=>{
  button.addEventListener('click',()=>{
    const message=document.querySelector('.gallery-message');
    if(message){
      message.textContent=button.dataset.galleryMessage;
      message.scrollIntoView({behavior:'smooth',block:'nearest'});
    }
  });
});
