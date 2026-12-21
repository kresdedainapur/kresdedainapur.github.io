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
 return '<section class="rank-slide" aria-label="'+e(label)+' results"><'+(isHome?'h2':'h3')+'>'+e(isHome?label.replace(' Year','-year'):label)+(isHome?' toppers.</':' toppers</')+(isHome?'h2':'h3')+'><ol>'+cards+'</ol></section>';
}).join('');
const archiveHref='results.html#year-'+latest.year;
const award=(x)=>x.collegeResult?'<p class="result-stat"><strong>'+e(x.collegeResult)+'</strong> college result</p>':'';
const hero='<div class="spotlight" id="student-honours" '+(latest.groups?.length?'data-ranks':'')+'><div class="spotlight-top"><p class="eyebrow">Results · '+pretty(latest.year)+'</p>'+award(latest)+(latest.groups?.length>1?'<div class="slide-controls" hidden><button aria-label="Previous year" data-prev>←</button><button aria-label="Next year" data-next>→</button></div>':'')+'</div>'+groups(latest,true)+(latest.groups?.length?'':'<h2>Latest exam results</h2><p>Result sheets are available in the archive.</p>')+'<div class="rank-foot"><a href="'+archiveHref+'">Browse results archive</a><span class="rank-status" aria-live="polite"></span></div></div>';
const navigation='<nav class="results-years" aria-label="Academic years"><span>Choose academic year</span>'+years.map((x,i)=>'<a href="#year-'+x.year+'">'+pretty(x.year)+(i===0?' <small>Latest</small>':'')+'</a>').join('')+'</nav>';
const archive=years.map((x,i)=>{
 const docs=(x.sheets||[]).map(([label,file])=>'<article class="panel"><p class="eyebrow">PDF result sheet</p><h3>'+e(label)+'</h3><div class="actions"><a class="button" href="'+link(file)+'">Open PDF ↗</a><a class="text-link" href="'+link(file)+'" download>Download PDF ↓</a></div></article>').join('');
 return '<section class="archive-year" id="year-'+x.year+'" tabindex="-1"><div class="year-heading"><div><p class="eyebrow">'+(i===0?'Latest academic year':'Previous academic year')+'</p><h2>'+pretty(x.year)+'</h2></div>'+award(x)+'</div>'+(x.groups?.length?'<div class="archived-toppers">'+groups(x,false)+'</div>':'')+(docs?'<div class="result-grid">'+docs+'</div>':'')+'</section>';
}).join('');
write('index.html',replace(read('index.html'),'results-highlight',hero));
write('results.html',replace(read('results.html'),'results-archive','<div class="wrap section archive-results">'+navigation+archive+'</div>'));

