// Round converted list prices up to the next $5; multiply/sum these displayed rates for USD quotes.
const archivizUSDFormatter = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:0});
window.archivizUSDPrice = pln => 5 * Math.ceil(Number(pln) / (4.1325 * 5));
window.archivizUSDFormat = usd => archivizUSDFormatter.format(usd);
window.archivizUSDMoney = pln => window.archivizUSDFormat(window.archivizUSDPrice(pln));
document.addEventListener('DOMContentLoaded',()=>{
 const css=document.querySelector('link[href="language-v144.css"]');
 const reveal=()=>document.querySelectorAll('[data-language-nav]').forEach(n=>{n.hidden=false;});
 if(css?.sheet)reveal();
 else if(css)css.addEventListener('load',reveal,{once:true});
 for(const a of document.querySelectorAll('[data-language-nav] a')) {
  const alternate=new URL(a.getAttribute('href'),location.href);
  alternate.search=location.search;alternate.hash=location.hash;a.href=alternate.href;
  a.addEventListener('click',()=>{alternate.search=location.search;alternate.hash=location.hash;a.href=alternate.href;});
 }
});
