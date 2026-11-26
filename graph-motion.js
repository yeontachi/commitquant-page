(() => {
  'use strict';
  const NS='http://www.w3.org/2000/svg', DURATION=2000, HOLD=1000;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const players=[];
  let sequence=0;
  const clamp=value=>Math.max(0,Math.min(1,value));
  const svgNode=(tag,attributes={})=>{
    const node=document.createElementNS(NS,tag);
    for(const [name,value] of Object.entries(attributes))node.setAttribute(name,value);
    return node;
  };
  const matrixText=m=>`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`;

  function prepare(svg,kind,prefix) {
    const width=parseFloat(svg.getAttribute('width')),height=parseFloat(svg.getAttribute('height'));
    svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
    svg.setAttribute('width','100%');svg.setAttribute('height','100%');
    svg.setAttribute('aria-hidden','true');svg.classList.add('graph-svg');
    const ids=new Map();
    for(const node of svg.querySelectorAll('[id]')) {
      const old=node.id;ids.set(old,prefix+old);node.id=prefix+old;
    }
    for(const node of svg.querySelectorAll('*'))for(const attr of [...node.attributes]) {
      const value=attr.value.replace(/url\(#([^)]*)\)/g,(all,id)=>`url(#${ids.get(id)||id})`);
      if(value!==attr.value)node.setAttributeNS(attr.namespaceURI,attr.name,value);
      if((attr.localName==='href')&&ids.has(attr.value.slice(1)))node.setAttributeNS(attr.namespaceURI,attr.name,'#'+ids.get(attr.value.slice(1)));
    }
    const defs=svgNode('defs');svg.append(defs);
    const masks=[],clips=[],growth=[],drops=[];
    const toRoot=node=>svg.getScreenCTM().inverse().multiply(node.getScreenCTM());
    const bounds=node=>{
      const b=node.getBBox(),m=toRoot(node);
      const points=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));
      const x=Math.min(...points.map(p=>p.x)),y=Math.min(...points.map(p=>p.y));
      return {x,y,width:Math.max(...points.map(p=>p.x))-x,height:Math.max(...points.map(p=>p.y))-y};
    };
    function mask(box,start=0,end=1,vertical=false) {
      const rect=svgNode('rect',{id:`${prefix}window-${masks.length}`,x:box.x,y:box.y,width:box.width,height:box.height});
      defs.append(rect);masks.push({rect,box,start,end,vertical});return rect;
    }
    function clip(node,rect) {
      const wrapper=svgNode('g',{'data-graph-clip':''});node.before(wrapper);wrapper.append(node);
      const id=`${prefix}clip-${clips.length}`,path=svgNode('clipPath',{id,clipPathUnits:'userSpaceOnUse'});
      path.append(svgNode('use',{href:'#'+rect.id,transform:matrixText(toRoot(wrapper).inverse())}));defs.append(path);
      clips.push({wrapper,id});
    }
    let overlays=null,drawDetail=null;
    const paths=[...svg.getElementsByTagNameNS(NS,'path')];
    if(kind==='commitment-stability') {
      // Select only the original surface polygons and their wire mesh. Axes,
      // floor contours, ticks and labels stay visible throughout the reveal.
      const surface=paths.filter(path=>{
        const fill=path.getAttribute('fill'),stroke=path.getAttribute('stroke');
        return (fill?.startsWith('#')&&!['#ffffff','#fafbfe'].includes(fill)&&!stroke)||
          (stroke==='#000000'&&path.getAttribute('stroke-width')==='0.58px');
      });
      const corner=svgNode('circle',{id:prefix+'surface-corner',cx:21.14,cy:228.59,r:0});defs.append(corner);
      for(const group of new Set(surface.map(path=>path.parentElement)))clip(group,corner);

      // The contour panel is a bitmap embedded in the original PDF. Reveal its
      // original plot pixels diagonally from top-left, with axes/legend fixed.
      const image=[...svg.getElementsByTagNameNS(NS,'image')][0];
      const reveal=svgNode('g',{'data-vision-reveal':''});svg.append(reveal);
      const region=svgNode('rect',{id:prefix+'vision-region',x:574,y:43,width:304,height:266});defs.append(region);
      // Keep the original quadrant captions visible while the plotted contours
      // reveal. The exclusion rectangles correspond only to those caption boxes.
      const plotMask=svgNode('mask',{id:prefix+'contour-data',maskUnits:'userSpaceOnUse',x:574,y:43,width:304,height:266});
      plotMask.append(svgNode('rect',{x:574,y:43,width:304,height:266,fill:'#fff'}));
      for(const box of [{x:577,y:44,width:117,height:35},{x:761,y:44,width:117,height:35},{x:577,y:276,width:117,height:33},{x:761,y:276,width:117,height:33}])plotMask.append(svgNode('rect',{...box,fill:'#000'}));
      defs.append(plotMask);
      reveal.setAttribute('mask',`url(#${plotMask.id})`);
      reveal.append(svgNode('rect',{x:574,y:43,width:304,height:266,fill:'#fff'}));
      const visionWindow=svgNode('polygon',{id:prefix+'vision-window',points:'574,43 574,43 574,43'});defs.append(visionWindow);
      if(image){
        const copy=image.cloneNode(true);copy.removeAttribute('clip-path');copy.setAttribute('transform',matrixText(toRoot(image)));
        reveal.append(copy);clip(copy,region);clip(copy.parentElement,visionWindow);
      }
      const focus=svgNode('g',{'data-vision-focus':'',fill:'none',stroke:'#4f83a5','stroke-linecap':'round'});
      const guide=svgNode('path',{d:'M 573 226 H 737 V 311','stroke-width':'1.4','stroke-dasharray':'4 5'});
      const halo=svgNode('circle',{cx:737,cy:226,r:17,'stroke-width':'1.8'});
      focus.append(guide,halo);svg.append(focus);
      drawDetail=progress=>{
        const surfaceProgress=clamp(progress/.88),visionProgress=clamp((progress-.18)/.72);
        corner.setAttribute('r',String(340*(1-(1-surfaceProgress)**2)));
        const edge=570*(1-(1-visionProgress)**2);
        visionWindow.setAttribute('points',`574,43 ${574+edge},43 574,${43+edge}`);
        reveal.style.display=progress>=1?'none':'';
        const emphasis=clamp((progress-.4)/.45);
        focus.setAttribute('opacity',String(emphasis*.8));
        guide.setAttribute('stroke-dashoffset',String(28*(1-emphasis)));
        halo.setAttribute('r',String(17+10*(1-emphasis)));
      };
      // Reuse the same animated artwork through two cropped viewports on
      // narrow screens, so both panels remain readable without changing data.
      const artwork=svgNode('g',{id:prefix+'stability-artwork'});
      for(const node of [...svg.children])if(node.localName!=='defs')artwork.append(node);
      defs.append(artwork);
      const desktop=svgNode('use',{href:'#'+artwork.id});svg.append(desktop);
      const mobile=svgNode('g');svg.append(mobile);
      for(const box of [{x:17,y:0,width:432,height:393,viewBox:'0 0 432 393'},{x:3,y:407,width:460,height:393,viewBox:'432 0 460 393'}]){
        const panel=svgNode('svg',box);panel.append(svgNode('use',{href:'#'+artwork.id}));mobile.append(panel);
      }
      const narrow=matchMedia('(max-width:620px)');
      const layout=()=>{svg.setAttribute('viewBox',narrow.matches?'0 0 466 800':`0 0 ${width} ${height}`);desktop.style.display=narrow.matches?'none':'';mobile.style.display=narrow.matches?'':'none';};
      narrow.addEventListener('change',layout);layout();
    } else if(kind==='performance-overview') {
      const colors=new Set(['#737d87','#ad703d','#4b7a9a','#86609e','#d5bfe7']);
      // Derive each radar's center from its original, equally spaced grid spokes.
      // Axes, benchmark labels and legends remain fixed; only the data shapes scale.
      const spokes=[[],[]];
      for(const path of paths.filter(node=>node.getAttribute('stroke')==='#d4d9df')) {
        const point=path.getPointAtLength(0).matrixTransform(toRoot(path));
        spokes[point.x<width/2?0:1].push(point);
      }
      const centers=spokes.map(points=>({x:points.reduce((sum,p)=>sum+p.x,0)/points.length,y:points.reduce((sum,p)=>sum+p.y,0)/points.length}));
      for(const path of paths) {
        if(!colors.has(path.getAttribute('stroke')))continue;
        const b=bounds(path);if(b.y+b.height/2>305)continue; // Keep the legend fixed.
        const panel=b.x+b.width/2<width/2?0:1;
        const ours=['#86609e','#d5bfe7'].includes(path.getAttribute('stroke'));
        const wrapper=svgNode('g',{'data-graph-scale':panel});path.before(wrapper);wrapper.append(path);
        const m=toRoot(wrapper),base=new DOMMatrix([m.a,m.b,m.c,m.d,m.e,m.f]);
        growth.push({wrapper,base,inverse:base.inverse(),center:centers[panel],start:ours?.08:0,end:ours?1:.92});
      }
    } else if(kind==='efficiency-overview') {
      const bars=paths.map(path=>({path,b:bounds(path)})).filter(({path,b})=>
        b.height>35&&b.width>15&&(['#dfdadd','#efd4dc'].includes(path.getAttribute('fill'))||(['#8f878c','#86001f'].includes(path.getAttribute('stroke'))&&parseFloat(path.getAttribute('stroke-width'))===1.5)));
      for(const {path,b} of bars) {
        const panel=b.x+b.width/2<width/2?0:1;
        const baseline=Math.max(...bars.filter(item=>(item.b.x+item.b.width/2<width/2?0:1)===panel).map(item=>item.b.y+item.b.height));
        const wrapper=svgNode('g',{'data-graph-bar':panel});path.before(wrapper);wrapper.append(path);
        const m=toRoot(wrapper),base=new DOMMatrix([m.a,m.b,m.c,m.d,m.e,m.f]);
        growth.push({wrapper,base,inverse:base.inverse(),center:{x:0,y:baseline},axis:'vertical',start:panel*.08,end:.92+panel*.08});
      }
      function dropAnnotation(node,type) {
        const b=bounds(node);
        const panel=b.x<width/2?0:1,column=Math.max(0,Math.min(2,Math.floor((b.x-panel*width/2-90)/75)));
        const wrapper=svgNode('g',{[`data-graph-${type}`]:`${panel}-${column}`});node.before(wrapper);wrapper.append(node);
        const m=toRoot(wrapper),base=new DOMMatrix([m.a,m.b,m.c,m.d,m.e,m.f]);
        drops.push({wrapper,base,inverse:base.inverse(),start:.12+column*.055+panel*.06,end:.7+column*.055+panel*.06});
      }
      // Each filled path contains a complete arrow shaft and head. Match the
      // ratio's timing and vertical travel, leaving baseline guides fixed.
      for(const path of paths.filter(node=>node.getAttribute('fill')==='#86001f'))dropAnnotation(path,'arrow');
      // Keep each original rotated ratio and multiplication sign together in timing.
      // Their local rotation is opposite to the y-axis titles, which remain fixed.
      for(const text of [...svg.getElementsByTagNameNS(NS,'text')]) {
        const rotation=text.transform.baseVal.consolidate()?.matrix;
        if(!rotation||Math.abs(rotation.a)>.01||rotation.b>-.9)continue;
        const b=bounds(text);if(b.height>65||b.x<70)continue;
        dropAnnotation(text,'ratio');
      }
    } else if(kind==='commitment-agreement') {
      const colors=new Set(['#7e8892','#5086a6','#b97841','#9467aa']);
      const line=mask({x:54,y:37,width:255,height:213},0,.82);
      const bars=[];
      for(const path of paths) {
        if(!colors.has(path.getAttribute('stroke')))continue;
        const stroke=parseFloat(path.getAttribute('stroke-width')),b=bounds(path);
        if(b.y+b.height/2<35)continue; // Keep the legend fixed.
        if(Math.abs(stroke-2.7)<.01)bars.push({path,b});
        else if(b.x+b.width/2<315)clip(path,line);
      }
      // The paper's bar paths extend down to zero outside a plot clipped at 50%.
      // Reveal from that visible axis baseline, rather than from the hidden zero.
      bars.sort((a,b)=>a.b.x-b.b.x).forEach(({path,b},i)=>clip(path,mask({x:b.x-3,y:b.y-3,width:b.width+6,height:Math.max(0,Math.min(b.y+b.height,242)-b.y)+6},.32+i*.1,.7+i*.1,true)));
    } else {
      // The paper embeds these distributions as images. Reveal the original pixels
      // within the plot areas while retaining the surrounding axes and labels.
      const images=[...svg.getElementsByTagNameNS(NS,'image')].map(node=>({node,b:bounds(node),matrix:toRoot(node)})).filter(({b})=>b.width>200&&b.height>100&&b.y<height&&b.y+b.height>0);
      overlays=svgNode('g',{'aria-hidden':'true'});svg.append(overlays);
      [{x:47,y:75,width:286,height:145},{x:379,y:75,width:325,height:145}].forEach((box,i)=>{
        const image=images.filter(({b})=>(b.x+b.width/2<width/2)===(i===0))[0];
        if(!image)return;
        overlays.append(svgNode('rect',{...box,fill:'#fff'}));
        const copy=image.node.cloneNode(true);copy.removeAttribute('clip-path');copy.setAttribute('transform',matrixText(image.matrix));
        overlays.append(copy);clip(copy,mask(box,i*.1,.9+i*.1));
      });
    }
    return progress=>{
      if(drawDetail)drawDetail(progress);
      for(const {wrapper,base,inverse,start,end} of drops) {
        if(progress>=1){wrapper.removeAttribute('transform');wrapper.removeAttribute('opacity');continue;}
        const p=clamp((progress-start)/(end-start)),eased=1-(1-p)**3;
        const move=new DOMMatrix().translate(0,-26*(1-eased));
        wrapper.setAttribute('transform',matrixText(inverse.multiply(move).multiply(base)));
        wrapper.setAttribute('opacity',String(p));
      }
      for(const {wrapper,base,inverse,center,start,end,axis} of growth) {
        if(progress>=1){wrapper.removeAttribute('transform');continue;}
        const p=clamp((progress-start)/(end-start)),scale=1-(1-p)**2;
        const radial=new DOMMatrix().translate(center.x,center.y).scale(axis==='vertical'?1:scale,scale).translate(-center.x,-center.y);
        wrapper.setAttribute('transform',matrixText(inverse.multiply(radial).multiply(base)));
      }
      for(const {rect,box,start,end,vertical} of masks) {
        const p=clamp((progress-start)/(end-start));
        if(vertical){rect.setAttribute('y',box.y+box.height*(1-p));rect.setAttribute('height',box.height*p);}
        else rect.setAttribute('width',box.width*p);
      }
      // At completion show the unmodified original artwork, including its dash patterns.
      for(const {wrapper,id} of clips) {
        if(progress>=1)wrapper.removeAttribute('clip-path');
        else wrapper.setAttribute('clip-path',`url(#${id})`);
      }
      if(overlays)overlays.style.display=progress>=1?'none':'';
    };
  }

  async function mount(preview) {
    const response=await fetch(preview.dataset.figure);if(!response.ok)return;
    const parsed=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
    if(parsed.querySelector('parsererror'))return;
    const svg=document.importNode(parsed.documentElement,true),stage=document.createElement('span');
    const id=`graph-${++sequence}-`,kind=preview.dataset.figure.split('/').pop().replace('.svg','');
    // PDF.js assigns document-local font names. Inline SVG styles share the
    // page's font registry, so namespace every embedded family before mounting.
    for(const style of svg.querySelectorAll('style'))style.textContent=style.textContent.replace(/\bg_d\d+_f\d+\b/g,name=>id+name);
    for(const node of svg.querySelectorAll('[font-family]'))node.setAttribute('font-family',node.getAttribute('font-family').replace(/\bg_d\d+_f\d+\b/g,name=>id+name));
    stage.className='paper-graph';stage.append(svg);preview.prepend(stage);
    const draw=prepare(svg,kind,id);
    const playOnce=kind==='commitment-stability';
    const player={preview,visible:false,elapsed:0,frame:0,last:null,progress:0,complete:false};players.push(player);
    function render(progress) {
      player.progress=clamp(progress);draw(player.progress);
      preview.dataset.graphProgress=player.progress.toFixed(3);
    }
    const canPlay=()=>player.visible&&!player.complete&&!document.hidden&&!reduced.matches;
    function tick(now) {
      if(!canPlay()){sync();return;}
      if(player.last!==null)player.elapsed+=Math.min(80,now-player.last);
      player.last=now;
      if(playOnce&&player.elapsed>=DURATION){render(1);player.complete=true;sync();return;}
      if(player.elapsed>=DURATION+HOLD)player.elapsed=0;
      render(Math.min(1,player.elapsed/DURATION));
      player.frame=requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(player.frame);player.frame=0;player.last=null;
      const running=canPlay();
      preview.dataset.graphPlaying=String(running);
      if(reduced.matches)render(1);
      else if(running)player.frame=requestAnimationFrame(tick);
    }
    player.sync=sync;
    const observer=new IntersectionObserver(([entry])=>{
      if(playOnce&&player.visible&&!entry.isIntersecting){
        player.elapsed=0;player.complete=false;
        render(reduced.matches?1:0);
      }
      player.visible=entry.isIntersecting;sync();
    },{threshold:playOnce?0:.12});
    observer.observe(preview);
    render(reduced.matches?1:0);preview.classList.add('graph-ready');sync();
  }
  document.addEventListener('visibilitychange',()=>players.forEach(player=>player.sync()));
  reduced.addEventListener('change',()=>players.forEach(player=>player.sync()));
  for(const preview of document.querySelectorAll('[data-figure]')) {
    if(!/\/(modality-sensitivity|commitment-agreement|performance-overview|efficiency-overview|commitment-stability)\.svg$/.test(preview.dataset.figure))continue;
    // A failed SVG enhancement leaves the original static figure and its PDF link intact.
    mount(preview).catch(error=>{
      console.warn('Graph animation unavailable; showing original figure.',error);
      preview.querySelector('.paper-graph')?.remove();
      preview.classList.remove('graph-ready');
    });
  }
})();
