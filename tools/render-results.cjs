// Rebuild just the Results archive and homepage honours from the verified manifest.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const write=(f,s)=>fs.writeFileSync(path.join(root,f),s);
const {years}=JSON.parse(read('content/results.json'));
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=y=>y.replace('-','–');
const link=f=>{assert(/^(assets\/(?:ranks|blue-reference)|RESULTS)\/[a-zA-Z0-9._/-]+$/.test(f)&&!f.split('/').includes('..')&&fs.existsSync(path.join(root,f)),'Missing or invalid asset: '+f);return e(f);};
function homePhoto(photo,isHome,current){const v=path.basename(photo);return current&&isHome&&/^first-[123]\.webp$/.test(v)?'assets/blue-reference/'+v:link(photo);}
const badgeLayout={'first-1':[89,11],'first-2':[75,18],'first-3':[81,25],'second-1':[83,10],'second-2':[91,18],'second-3':[86,23]};
function medal(photo,rank,isHome){const m=badgeLayout[path.basename(photo,'.webp')];return isHome&&m?'<span class="portrait-medal" aria-hidden="true" style="--medal-x:'+m[0]+'%;--medal-y:'+m[1]+'%">'+rank+'</span>':'';}
function replace(s,id,value){const from='<!-- '+id+':start -->',to='<!-- '+id+':end -->';const i=s.indexOf(from),j=s.indexOf(to,i);assert(i>=0&&j>=0,id);return s.slice(0,i)+from+value+to+s.slice(j+to.length);}
assert(years.length&&new Set(years.map(x=>x.year)).size===years.length,'Use one entry per academic year');
years.forEach(({year,groups=[],sheets=[],collegeResult})=>{
 assert(/^\d{4}-\d{2}$/.test(year)&&Number(year.slice(5))===(Number(year.slice(0,4))+1)%100,'Use YYYY-YY: '+year);
 assert(groups.length||sheets.length,'Do not publish an empty academic year');
 if(collegeResult)assert(/^\d+(?:\.\d+)?%$/.test(collegeResult)&&parseFloat(collegeResult)<=100,'Invalid result rate');
 groups.forEach(g=>{assert(g.label&&g.students.length>0&&g.students.length<=3,'Use one to three ranked students per group');const ranks=g.students.map(x=>x[0]);assert(ranks.every((k,i)=>k===i+1),'Ranks must start at 1');g.students.forEach(([,score,pct,photo])=>{assert(Number.isInteger(score)&&score>=0&&/^\d{1,3}(\.\d{1,2})?$/.test(pct)&&Number(pct)<=100,'Invalid marks/percentage');link(photo)})});
 sheets.forEach(([,file])=>link(file));
});
years.sort((a,b)=>b.year.localeCompare(a.year));
const latest=years[0];
const groups=(cohort,isHome)=> (cohort.groups||[]).map(({label,students})=>{
 const cards=students.map(([rank,score,pct,photo,name])=>'<li class="rank"><figure class="portrait"><img src="'+homePhoto(photo,isHome,cohort.year==='2025-26')+'" width="218" height="214" alt="'+e(name||label+', rank '+rank+' student, '+pretty(cohort.year))+'" '+(isHome?'':'loading="lazy" ')+'decoding="async">'+(homePhoto(photo,isHome,cohort.year==='2025-26').startsWith('assets/blue-reference/')?'':medal(photo,rank,isHome))+'</figure><div class="rank-text"><b>'+e(name||'Rank '+rank)+'</b><span>'+e(name?'Rank '+rank+' · ':'')+score+' marks · <strong>'+e(pct)+'%</strong></span></div></li>').join('');
 return '<section class="rank-slide" aria-label="'+e(label)+' results"><'+'h3'+'>'+e(isHome?label.replace(' Year','-year'):label)+(isHome?' toppers.</':' toppers</')+'h3'+'><ol>'+cards+'</ol></section>';
}).join('');
const archiveHref='results.html#year-'+latest.year;
const award=(x)=>x.collegeResult?'<p class="result-stat"><strong>'+e(x.collegeResult)+'</strong> college result</p>':'';
const hero='<div class="honours-board" id="student-honours"><header class="honours-summary"><div><p class="eyebrow">Results · '+pretty(latest.year)+'</p><h2>Meet our toppers</h2></div>'+award(latest)+'</header>'+(latest.groups?.length?'<div class="honours-groups">'+groups(latest,true)+'</div>':'<p>Result sheets are available in the archive.</p>')+'<div class="rank-foot"><a href="'+archiveHref+'">Browse results archive</a></div></div>';
const navigation='<nav class="exam-jumps" aria-label="Academic years"><span>Jump to academic year:</span>'+years.map((x,i)=>'<a href="#year-'+x.year+'">'+pretty(x.year)+(i===0?' · Latest':' <span aria-hidden="true">↓</span>')+'</a>').join('')+'</nav>';
const intro='<section class="exam-hero"><div class="wrap exam-hero-inner"><div class="exam-hero-copy"><nav class="ncte-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Results</span></nav><h1>Examination <em>Results</em></h1><p>Browse D.El.Ed. student honours and result sheets by academic year.</p>'+navigation+'</div><img class="exam-campus" src="assets/results-reference/campus.webp" width="593" height="215" alt="" fetchpriority="high"></div></section>';
const examAward=x=>x.collegeResult?'<p class="exam-award"><strong>'+e(x.collegeResult)+'</strong><span>college result</span></p>':'';
function examGroups(cohort){
 return (cohort.groups||[]).map(({label,students})=>{
  const cards=students.map(([rank,score,pct,photo,name])=>{
   const picture=homePhoto(photo,true,cohort.year==='2025-26');
   const layout=cohort.year==='2025-26'?{'second-1':[84,15.5],'second-2':[90,23.5],'second-3':[86,28.7]}[path.basename(photo,'.webp')]:null;
   const gold=picture.startsWith('assets/blue-reference/')?'':layout?'<span class="exam-medal" aria-hidden="true" style="--exam-x:'+layout[0]+'%;--exam-y:'+layout[1]+'%">'+rank+'</span>':'<span class="exam-corner" aria-hidden="true">'+rank+'</span>';
   return '<li><div class="exam-photo"><img src="'+picture+'" alt="'+e(name||label+', rank '+rank+' student, '+pretty(cohort.year))+'" width="218" height="214" decoding="async">'+gold+'</div><div class="exam-score">'+(name?'<span class="exam-name">'+e(name)+'</span>':'')+'<span>'+score+' marks</span><strong>'+e(pct)+'%</strong></div></li>';
  }).join('');
  return '<section class="exam-cohort"><h3>'+e(label.replace(' Year','-year'))+' toppers</h3><ol>'+cards+'</ol></section>';
 }).join('');
}
const docIcon='<svg viewBox="0 0 32 38" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2h16l10 10v24H4zM20 2v10h10M10 17h14m-14 6h14m-14 6h10"/></svg>';
const archive=years.map((x,i)=>{
 const hasGroups=Boolean(x.groups?.length);
 const docs=(x.sheets||[]).map(([label,file])=>'<article class="exam-document">'+docIcon+'<h3>'+e(label)+'</h3><div class="exam-links"><a href="'+link(file)+'" aria-label="Open '+e(label)+' PDF, '+pretty(x.year)+'">Open PDF <span aria-hidden="true">↗</span></a><a href="'+link(file)+'" download aria-label="Download '+e(label)+' PDF, '+pretty(x.year)+'">Download PDF <span aria-hidden="true">↓</span></a></div></article>').join('');
 return '<section class="exam-year" id="year-'+x.year+'" tabindex="-1"><div class="exam-year-heading'+(hasGroups?'':' exam-archive-heading')+'"><h2>'+(hasGroups||i===0?'':'Results archive · ')+pretty(x.year)+'</h2>'+examAward(x)+'</div>'+(hasGroups?'<div class="exam-cohorts">'+examGroups(x)+'</div>':'')+(docs?'<div class="exam-documents">'+docs+'</div>':'')+'</section>';
}).join('');
write('index.html',replace(read('index.html'),'results-highlight',hero));
write('results.html',replace(read('results.html'),'results-archive',intro+'<div class="wrap exam-results">'+archive+'</div>'));
