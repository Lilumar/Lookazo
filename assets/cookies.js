(function(){var K='lz-cookies',cb,st;
function get(){try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}}
function save(a){var v={tecnicas:true,afiliacion:!!a,fecha:new Date().toISOString().slice(0,10)};try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}window.lzConsent=v;cb.hidden=true}
function build(){cb=document.createElement('div');cb.id='lz-cb';cb.setAttribute('role','dialog');cb.setAttribute('aria-label','Aviso de cookies');cb.hidden=true;
cb.innerHTML='<div class="in"><p><b>Cookies.</b> Usamos cookies técnicas, necesarias para que la web funcione. Si en el futuro hay enlaces de afiliado, la red de afiliación y la tienda podrían instalar cookies para registrar una compra y pagar una comisión, y solo con tu permiso. Más información en la <a href="cookies.html">política de cookies</a>.</p><div class="cf" hidden><label><input type="checkbox" checked disabled> Técnicas (necesarias)</label><label><input type="checkbox" id="lz-aff"> Afiliación (de terceros)</label></div><div class="bt"><button type="button" class="p" data-a="y">Aceptar</button><button type="button" data-a="n">Rechazar</button><button type="button" data-a="c">Configurar</button></div></div>';
document.body.appendChild(cb);
cb.addEventListener('click',function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-a');if(!a)return;
if(a=='y')save(true);else if(a=='n')save(false);else{var cf=cb.querySelector('.cf');if(cf.hidden){cf.hidden=false;e.target.textContent='Guardar selección';e.target.className='p';st=1}else save(document.getElementById('lz-aff').checked)}})}
function show(){var v=get();cb.querySelector('.cf').hidden=true;cb.querySelector('[data-a=c]').textContent='Configurar';cb.querySelector('[data-a=c]').className='';document.getElementById('lz-aff').checked=!!(v&&v.afiliacion);cb.hidden=false}
function init(){build();var v=get();if(v)window.lzConsent=v;else show();
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-cookie-open]')){e.preventDefault();show()}})}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
