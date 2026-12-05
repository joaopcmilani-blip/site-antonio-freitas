(function(){
if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
var d,b=document.createElement('button');b.type='button';b.textContent='📲 Instalar app';b.hidden=true;
b.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;border:0;border-radius:999px;padding:12px 20px;font:700 15px system-ui,sans-serif;background:#d8b266;color:#100d19;box-shadow:0 8px 24px #0006;cursor:pointer';
document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(b)});
addEventListener('beforeinstallprompt',function(e){e.preventDefault();d=e;b.hidden=false});
b.addEventListener('click',function(){if(d){d.prompt();d.userChoice.finally(function(){d=null;b.hidden=true})}});
addEventListener('appinstalled',function(){b.hidden=true});
if(/iphone|ipad|ipod/i.test(navigator.userAgent)){b.hidden=false;b.addEventListener('click',function(){if(!d)alert('Toque em Compartilhar e depois em "Adicionar à Tela de Início".')})}
})();
