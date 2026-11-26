(() => {
  'use strict';
  const demo = window.CQ_DEMO;
  const $ = id => document.getElementById(id);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const methods = demo.methods || [
    {key:'FP',name:'Full precision (FP)',description:'Reference path',className:'reference'},
    {key:'CommitQuant',name:'CommitQuant',description:'Same commitments as FP',className:'ours'},
    {key:'FlatQuant',name:'Quantized baseline',description:'Same start, different continuation',className:'baseline'}
  ];
  let step = 0, timer = null, resumeWhenVisible = false;
  const normalizeWord = word => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'');
  const referenceWords = new Set(demo.words.FP.map(normalizeWord));
  const baselineName = methods.find(method=>method.key===demo.divergentMethod)?.name || 'Quantized baseline';
  const committedAt = Object.fromEntries(methods.map(method=>[method.key,new Map(demo.groups[method.key].flatMap((group,index)=>group.map(position=>[position,index+1])))]));
  $('demo-image').src = demo.image;
  $('demo-image').alt = demo.alt;
  $('demo-prompt').textContent = demo.prompt;
  $('demo-max').textContent = demo.totalSteps;
  $('demo-range').max = demo.totalSteps;
  $('demo-lanes').innerHTML = methods.map(method => `<section class="demo-lane ${method.className}" data-method="${method.key}" aria-label="${method.name} word-level response"><div class="demo-lane-label"><h3>${method.name}</h3><span class="demo-lane-status">${method.description}</span></div><div class="demo-wordflow">${demo.words[method.key].map((word,position)=>`<span class="demo-token" data-position="${position}" style="--token-width:${Math.max(4,...methods.map(item=>demo.words[item.key][position]?.length || 0))}ch"></span>`).join('')}</div></section>`).join('');

  function render() {
    $('demo-step').textContent = step;
    $('demo-range').value = step;
    const diverged = Number.isInteger(demo.branchStep) && step >= demo.branchStep;
    $('demo-phase').textContent = step === 0 ? 'All positions masked' : step >= demo.wordDifferenceStep ? `${baselineName} wording diverges; CommitQuant stays aligned` : diverged ? `${baselineName} follows a different order` : 'Shared commitments across all three models';
    $('demo-phase').classList.toggle('diverged',diverged);
    $('demo-phase').classList.toggle('word-diverged',step>=demo.wordDifferenceStep);
    const counts = methods.map(method=>demo.groups[method.key][step-1]?.length || 0);
    const minimum = Math.min(...counts), maximum = Math.max(...counts);
    $('demo-rate').textContent = !step ? 'Up to 2 words per step' : minimum === maximum ? `${maximum} ${maximum === 1 ? 'word' : 'words'} per model` : minimum === 0 ? `FP/CQ complete · ${baselineName}: 1 word` : `${minimum}–${maximum} words per model`;
    for(const method of methods) {
      const lane = document.querySelector(`[data-method="${method.key}"]`);
      const committed = new Set(demo.groups[method.key].slice(0,step).flat());
      const newest = new Set(step ? demo.groups[method.key][step-1] || [] : []);
      for(const token of lane.querySelectorAll('.demo-token')) {
        const position = Number(token.dataset.position), visible = committed.has(position);
        const word = demo.words[method.key][position];
        token.textContent = visible ? word : '';
        token.classList.toggle('committed',visible);
        token.classList.toggle('newest',newest.has(position));
        const compare = visible && method.key !== 'FP';
        const sameWord = demo.wordComparison === 'reference-vocabulary' ? referenceWords.has(normalizeWord(word)) : normalizeWord(word) === normalizeWord(demo.words.FP[position] || '');
        const samePosition = normalizeWord(word) === normalizeWord(demo.words.FP[position] || '');
        const sameStep = committedAt[method.key].get(position) === committedAt.FP.get(position);
        const reordered = compare && sameWord && !(samePosition && sameStep);
        token.classList.toggle('matches',compare && sameWord && !reordered);
        token.classList.toggle('reordered',reordered);
        token.classList.toggle('different',compare && !sameWord);
        const comparison = compare ? !sameWord ? ', word does not appear in FP' : reordered ? ', word appears in FP but commits at a different step or position' : ', same word and commitment step as FP' : '';
        token.setAttribute('aria-label',`Position ${position+1}: ${visible ? word : 'masked'}${comparison}`);
      }
      const changed = method.key === demo.divergentMethod && diverged;
      lane.classList.toggle('has-diverged',changed);
      const complete = step >= demo.groups[method.key].length;
      const differentWords = lane.querySelector('.demo-token.different') !== null;
      lane.classList.toggle('has-word-difference',differentWords);
      lane.querySelector('.demo-lane-status').textContent = complete ? `Complete · ${demo.groups[method.key].length} steps` : changed ? differentWords ? 'Different words and commit order' : 'Different commit order' : method.description;
    }
  }

  function pause() {
    if(timer !== null) window.clearTimeout(timer);
    timer = null;
    $('demo-play').textContent = 'Play';
    $('demo-play').setAttribute('aria-label','Play illustrative decoding');
    $('demo-play').setAttribute('aria-pressed','false');
  }
  function play() {
    pause();
    if(step >= demo.totalSteps) step = 0;
    $('demo-play').textContent = 'Pause';
    $('demo-play').setAttribute('aria-label','Pause illustrative decoding');
    $('demo-play').setAttribute('aria-pressed','true');
    render();
    const tick = () => {
      step = step >= demo.totalSteps ? 0 : step+1;
      render();
      timer = window.setTimeout(tick,step === demo.totalSteps ? 2400 : step === 0 ? 1000 : 540);
    };
    timer = window.setTimeout(tick,800);
  }
  $('demo-play').addEventListener('click',()=>timer === null ? play() : pause());
  $('demo-restart').addEventListener('click',()=>{step=0;play();});
  $('demo-range').addEventListener('input',event=>{pause();step=Number(event.target.value);render();});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) {resumeWhenVisible=timer !== null;pause();}
    else if(resumeWhenVisible && !reduced.matches) {resumeWhenVisible=false;play();}
  });
  reduced.addEventListener('change',()=>{if(reduced.matches) {pause();step=demo.totalSteps;render();}});
  render();
  if(reduced.matches) {step=demo.totalSteps;render();}
  else if(!document.hidden) play();
})();
