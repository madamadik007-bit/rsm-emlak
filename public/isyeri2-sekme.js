(function(){
 fetch('/api/me',{credentials:'same-origin'}).then(function(r){
  if(!r.ok)return;
  var b=document.createElement('button');
  b.textContent='İş Yeri 2';
  b.style.cssText='position:fixed;top:10px;right:10px;z-index:99999;background:#004a99;color:#fff;border:0;border-radius:6px;padding:10px 16px;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  b.onclick=function(){
   var o=document.getElementById('iy2-overlay');
   if(o){o.remove();b.textContent='İş Yeri 2';return;}
   o=document.createElement('div');
   o.id='iy2-overlay';
   o.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:#fff';
   o.innerHTML='<iframe src="/isyeri2.html" style="width:100%;height:100%;border:0"></iframe>';
   document.body.appendChild(o);
   b.textContent='Kapat';
  };
  document.body.appendChild(b);
 }).catch(function(){});
})();
