import base from './index.js';
export default {
 async fetch(request, env, ctx) {
  const response = await base.fetch(request, env, ctx);
  try {
   const url = new URL(request.url);
   const type = response.headers.get('content-type') || '';
   if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html') && response.status === 200 && type.includes('text/html') && typeof HTMLRewriter !== 'undefined') {
    return new HTMLRewriter().on('body', { element(el) { el.append('<script src="/isyeri2-sekme.js" defer></script>', { html: true }); } }).transform(response);
   }
  } catch (e) {}
  return response;
 }
};
