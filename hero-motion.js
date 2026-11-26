(() => {
  'use strict';
  const hero=document.querySelector('.hero');
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!hero||reduced.matches){root.classList.remove('hero-motion-pending');return;}

  // Wrap text only, preserving the original brand color, spaces, line break,
  // natural hyphen wrapping and accessible reading order.
  const heading=hero.querySelector('h1'),textNodes=[];
  const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())textNodes.push(walker.currentNode);
  const words=[];
  for(const node of textNodes){
    const fragment=document.createDocumentFragment();
    for(const piece of node.textContent.split(/(\s+)/)){
      if(!piece)continue;
      if(/^\s+$/.test(piece))fragment.append(document.createTextNode(piece));
      else{const word=document.createElement('span');word.textContent=piece;fragment.append(word);words.push(word);}
    }
    node.replaceWith(fragment);
  }

  const items=[];
  let finalDelay=0,timer=0,observer,effectLayer;
  function schedule(nodes,order,start,interval,batchSize=2){
    order.forEach((index,position)=>{
      const node=nodes[index];if(!node)return;
      const delay=start+Math.floor(position/batchSize)*interval;
      node.classList.add('hero-diffusion-item');
      node.style.setProperty('--hero-delay',`${delay}ms`);
      items.push(node);finalDelay=Math.max(finalDelay,delay);
    });
  }
  // Fixed, scattered groups commit together; this is a decorative intro,
  // independent of the measured/illustrative generation demo below.
  schedule(words,[0,5,2,4,1,7,3,6],350,600);
  schedule([...hero.querySelectorAll('.author')],[0,6,3,8,1,5,2,7,4],1150,230);
  schedule([...hero.querySelectorAll('.affiliation-row>span')],[0,4,2,6,1,5,3],1750,220);
  schedule([...hero.querySelectorAll('.affiliation-logo')],[0,6,2,4,1,5,3],2100,200);
  schedule([...hero.querySelectorAll('#hero-resource-links>*')],[0,1],2800,0);
  hero.dataset.heroState='ready';

  function buildEffects(){
    effectLayer?.remove();
    effectLayer=document.createElement('span');
    effectLayer.className='hero-token-field';effectLayer.setAttribute('aria-hidden','true');
    const origin=hero.getBoundingClientRect();
    for(const word of words){
      const delay=parseFloat(word.style.getPropertyValue('--hero-delay'));
      // Inline fragments preserve natural wrapping, including split hyphenated
      // words on phones. The decorative masks never participate in layout.
      for(const rect of word.getClientRects()){
        if(!rect.width)continue;
        const x=rect.left-origin.left-3,y=rect.top-origin.top+rect.height*.12;
        const width=rect.width+6,height=rect.height*.78;
        const mask=document.createElement('span');mask.className='hero-token-mask';
        Object.assign(mask.style,{left:`${x}px`,top:`${y}px`,width:`${width}px`,height:`${height}px`});
        mask.style.setProperty('--hero-delay',`${delay}ms`);effectLayer.append(mask);
        for(const [fx,fy,dx,dy] of [[0,.18,-12,-7],[.94,0,11,-9],[.08,1,-10,8],[1,.82,12,7]]){
          const fragment=document.createElement('span');fragment.className='hero-token-fragment';
          Object.assign(fragment.style,{left:`${x+width*fx}px`,top:`${y+height*fy}px`});
          fragment.style.setProperty('--hero-delay',`${delay-90}ms`);
          fragment.style.setProperty('--fragment-x',`${dx}px`);fragment.style.setProperty('--fragment-y',`${dy}px`);
          effectLayer.append(fragment);
        }
      }
    }
    hero.append(effectLayer);
  }
  buildEffects();

  function finish(){
    clearTimeout(timer);observer?.disconnect();
    effectLayer?.remove();removeEventListener('resize',onResize);
    for(const item of items){item.classList.remove('hero-diffusion-item');item.style.removeProperty('--hero-delay');}
    hero.classList.remove('hero-diffusion-playing');
    hero.dataset.heroState='complete';root.classList.remove('hero-motion-pending');
  }
  function start(){
    if(hero.dataset.heroState!=='ready')return;
    hero.dataset.heroState='playing';hero.classList.add('hero-diffusion-playing');
    observer.disconnect();timer=setTimeout(finish,finalDelay+340);
  }
  observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)start();},{threshold:.15});
  observer.observe(hero);
  function onResize(){if(hero.dataset.heroState==='playing')finish();else if(hero.dataset.heroState==='ready')buildEffects();}
  addEventListener('resize',onResize);
  reduced.addEventListener('change',()=>{if(reduced.matches)finish();});
  root.classList.remove('hero-motion-pending');
})();
