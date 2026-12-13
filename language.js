window.archivizUSDMoney=(pln)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2}).format(Number(pln)/4.1325);
document.addEventListener('DOMContentLoaded',()=>{
 for(const a of document.querySelectorAll('[data-language-nav] a')) {
  const alternate=new URL(a.getAttribute('href'),location.href);
  alternate.search=location.search;alternate.hash=location.hash;a.href=alternate.href;
  a.addEventListener('click',()=>{alternate.search=location.search;alternate.hash=location.hash;a.href=alternate.href;});
 }
});
