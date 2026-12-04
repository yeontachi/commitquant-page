(() => {
  'use strict';
  const results = window.CQ_APPENDIX_RESULTS;
  const config = window.CQ_CONFIG || {};
  const $ = id => document.getElementById(id);
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  document.querySelectorAll('[data-figure]').forEach(button=>button.addEventListener('click',()=>{
    $('figure-dialog-title').textContent=button.dataset.title;
    $('expanded-figure').src=button.dataset.figure;
    $('expanded-figure').alt=button.querySelector('img').alt;
    $('figure-pdf').href=button.dataset.figure.replace(/\.svg$/,'.pdf');
    $('figure-dialog').showModal();
  }));
  $('close-figure').addEventListener('click',()=>$('figure-dialog').close());
  $('figure-dialog').addEventListener('click',event=>{
    const bounds=$('figure-dialog').getBoundingClientRect();
    if(event.target===$('figure-dialog')&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom))$('figure-dialog').close();
  });

  function renderResults() {
    const table=$('benchmark-table');
    for(const model of results.models) {
      const maxima=Array.from({length:8},(_,column)=>Math.max(...model.rows.filter(row=>row.name!=='Full precision').map(row=>row.values[column])));
      const body=document.createElement('tbody');body.dataset.model=model.label;
      body.innerHTML=`<tr class="model-group"><th colspan="9" scope="rowgroup">${escape(model.label)}</th></tr>`+model.rows.map(row=>{
        const name=row.name==='Full precision'?`Original (${row.precision})`:row.name==='CommitQuant'?'CommitQuant (ours)':row.name;
        const label=`${escape(name)}${row.reimplementation?'<sup>∗</sup>':''}${row.venue?`<span class="table-method-venue">(${escape(row.venue)})</span>`:''}`;
        return `<tr class="${row.name==='CommitQuant'?'ours':row.name==='Full precision'?'fp':'baseline'}"><th scope="row">${label}</th>${row.values.map((value,i)=>`<td${row.name!=='Full precision'&&value===maxima[i]?' class="best"':''}>${value.toFixed(2)}</td>`).join('')}</tr>`;
      }).join('');
      table.append(body);
    }
  }

  function safeUrl(value,allowHttp=false) {try {const url = new URL(value); return url.protocol === 'https:'||(allowHttp&&url.protocol==='http:') ? url.href : null;} catch {return null;}}
  if (config.authors?.length) {
    $('authors').hidden = false;
    const rows = [...new Set(config.authors.map(author=>author.row || 1))];
    $('authors').innerHTML = rows.map(row=>`<div class="author-row">${config.authors.filter(author=>(author.row || 1)===row).map(author=>{
      const url = safeUrl(author.url,true);
      const name = url ? `<a href="${escape(url)}" rel="noopener">${escape(author.name)}</a>` : escape(author.name);
      const affiliation = (author.affiliations || []).join(',');
      const suffix = `${affiliation}${author.marker ? `${affiliation ? ',' : ''}${author.marker}` : ''}`;
      return `<span class="author">${name}${suffix ? `<sup>${escape(suffix)}</sup>` : ''}</span>`;
    }).join('')}</div>`).join('');
  }
  if (config.affiliations?.length) {
    $('affiliations').hidden = false;
    const rows=[...new Set(config.affiliations.map(item=>item.row||1))];
    const names=rows.map(row=>`<div class="affiliation-row">${config.affiliations.filter(item=>(item.row||1)===row).map(item=>`<span><sup>${escape(item.id)}</sup>${escape(item.name)}</span>`).join('')}</div>`).join('');
    const logos=`<div class="affiliation-logos" aria-label="Affiliation logos">${config.affiliations.map(item=>{
      const mark=`<img src="${escape(item.logo)}" alt="${escape(item.name)} logo" decoding="async">`;
      const crop=item.id===1?'korea-emblem-crop':item.id===7?'skku-emblem-crop':'';
      return `<span class="affiliation-logo">${crop?`<span class="${crop}">${mark}</span>`:mark}</span>`;
    }).join('')}</div>`;
    $('affiliations').innerHTML=names+logos;
  }
  const resourceIcons = {
    paper:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8 12h8M8 16h6"/></svg>',
    code:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/></svg>'
  };
  $('hero-resource-links').innerHTML = [['Paper Link',config.paperUrl,'paper'],['Code',config.codeUrl,'code']].map(([label,value,icon])=>{
    const url=safeUrl(value),content=`${resourceIcons[icon]}<span>${label}</span>`,className=`button${icon==='paper'?' primary':''}`;
    return url ? `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${content}</a>` : `<button class="${className}" type="button" disabled title="Link will be added later">${content}</button>`;
  }).join('');
  const citation=$('bibtex-code'),copyCitation=$('copy-bibtex');
  if(citation&&copyCitation){
    if(config.bibtex)citation.textContent=config.bibtex;
    copyCitation.disabled=false;
    copyCitation.addEventListener('click',async()=>{
      try{
        await navigator.clipboard.writeText(citation.textContent);
        copyCitation.textContent='Copied';
        $('citation-copy-status').textContent='BibTeX copied to clipboard.';
      }catch{
        const range=document.createRange();range.selectNodeContents(citation);
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
        $('citation-copy-status').textContent='Copy the selected BibTeX text using your browser’s Copy command.';
      }
    });
  }
  renderResults();
})();
