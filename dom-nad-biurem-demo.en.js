'use strict';

for (const group of document.querySelectorAll('[data-tabs]')) {
  const links = [...group.querySelectorAll('[data-tab]')];
  const panels = [...group.querySelectorAll('[data-panel]')];
  if (!links.length || links.length !== panels.length) continue;
  const list = group.querySelector('.switch-list');
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-orientation', 'horizontal');

  function select(index, focus = false) {
    for (let i = 0; i < links.length; i++) {
      const current = i === index;
      links[i].setAttribute('aria-selected', String(current));
      links[i].tabIndex = current ? 0 : -1;
      panels[i].hidden = !current;
    }
    if (group.classList.contains("access-body")) group.dataset.route = index === 1 ? "walk" : "drive";
    if (focus) links[index].focus();
  }

  links.forEach((link, index) => {
    const panel = panels[index];
    link.id = `${panel.id}-tab`;
    link.setAttribute('role', 'tab');
    link.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', link.id);
    if (!panel.querySelector('a,button,input')) panel.tabIndex = 0;
    link.addEventListener('click', event => {
      event.preventDefault();
      select(index);
    });
    link.addEventListener('keydown', event => {
      const keys = {
        ArrowRight: (index + 1) % links.length,
        ArrowLeft: (index + links.length - 1) % links.length,
        Home: 0,
        End: links.length - 1
      };
      if (event.key === ' ') {
        event.preventDefault();
        select(index);
      } else if (Object.hasOwn(keys, event.key)) {
        event.preventDefault();
        select(keys[event.key], true);
      }
    });
  });
  const start = panels.findIndex(panel => `#${panel.id}` === location.hash);
  select(start < 0 ? 0 : start);
  window.addEventListener('hashchange', () => {
    const index = panels.findIndex(panel => `#${panel.id}` === location.hash);
    if (index >= 0) select(index);
  });
}

const viewer = document.querySelector('.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  let caller = null;
  for (const link of document.querySelectorAll('[data-zoom]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      caller = link;
      image.alt = link.querySelector('img').alt;
      image.src = link.getAttribute('href');
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      viewer.close();
    }
  });
  viewer.addEventListener('close', () => {
    caller?.focus();
    image.removeAttribute('src');
  });
}

const facade = document.querySelector('[data-facade]');
if (facade) {
  const zones = [...facade.querySelectorAll('button[data-zone]')];
  const info = {
    start: ["BUILDING ZONES","Look at the elevation","Select an office, apartment or access. Highlights are imaginative.",'#wnetrza',"See interiors"],
    office:['01 / PARTER',"Office from the entrance","The view zone of the reception of the guests, the workplace and the meeting place.",'#biuro',"Compare Office Layouts"],
    home:["02 / FIRE","Private living area","Conceptual living room on the floor, except for the movement of guests in the office area.",'#wnetrze-salon',"See the living room"],
    access:['03 / DOJAZD',"Access to the glass entrance","Illustrated road from the street to the office entrance.",'#dojazd',"Check your commute"]
  };
  let locked = 'start';
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const more = facade.querySelector('[data-zone-more]');
  const fields = ['index','title','copy'].map(name=>facade.querySelector('[data-zone-'+name+']'));
  function show(zone) {
    if (facade.dataset.active === zone) return;
    facade.dataset.active=zone;
    const values=info[zone];
    fields.forEach((f,i)=>{f.textContent=values[i]});
    more.href=values[3];more.firstChild.textContent=values[4]+' ';
    facade.removeAttribute('data-changing');
    requestAnimationFrame(()=>facade.setAttribute('data-changing',''));
  }
  function lock(key) {
    locked=key;
    for(const b of zones)b.setAttribute('aria-pressed',String(b.dataset.zone===key));
    show(key);
  }
  for(const key of ['office','home','access']) {
    const region=facade.querySelector('.region-'+key);
    region.addEventListener('pointerenter',()=>{if(hover.matches)show(key)});
    region.addEventListener('click',()=>lock(key));
  }
  for(const button of zones){
    const key=button.dataset.zone;
    button.addEventListener('pointerenter',()=>{if(hover.matches)show(key)});
    button.addEventListener('focus',()=>show(key));
    button.addEventListener('click',()=>lock(key));
  }
  facade.addEventListener('pointerleave',()=>{if(hover.matches&&!facade.contains(document.activeElement))show(locked)});
  facade.addEventListener('focusout',event=>{if(!facade.contains(event.relatedTarget))show(locked)});
  facade.addEventListener('keydown',event=>{if(event.key==='Escape'){locked='start';for(const b of zones)b.setAttribute('aria-pressed','false');show(locked)}});
}
