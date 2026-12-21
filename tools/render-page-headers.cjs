// Render the common page banner in the static pages. Keep page-specific text and actions here.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const missingBase=process.argv[3]||'/';
assert(/^\/(?:[\w-]+\/)*$/.test(missingBase),'Expected a root-relative 404 base');
const pages={
 'index.html':{
   label:'Home', title:'Preparing the next generation of <em>teachers.</em>',
   text:'Explore our Diploma in Elementary Education and discover campus life in Ainapur.',
   actions:[['course.html#admission','Explore admissions','↗'],['results.html','View results','↗']],
 },
 'about.html':{
   label:'About',title:'About the <em>college</em>',text:'The story of K.R.E. Society and teacher education in Ainapur.',
   photo:['assets/about-reference/hero.webp',443,227,'K.R.E.S D.Ed College campus in Ainapur'],
 },
 'course.html':{label:'Academics',title:'Course and <em>admissions</em>',text:'Diploma in Elementary Education (D.El.Ed.) · 2 years'},
 'facilities.html':{label:'Facilities',title:'Campus <em>Facilities</em>',text:'Explore the spaces where our students study, live and play.'},
 'campus-life.html':{
   label:'Campus Life',title:'College life in <em>pictures</em>',text:'Student gatherings, celebrations and everyday moments at K.R.E.S D.Ed College, Ainapur.',
   photo:['img/events/e8_large.jpg?photo=original',640,480,'Students attending a talk in the college hall'],
   actions:[['#events','Browse photos','↓'],['facilities.html','Explore facilities','→']],
 },
 'professors.html':{label:'Faculty',title:'Faculty and <em>staff</em>',text:'Meet the people supporting teacher education at K.R.E.S D.Ed College.'},
 'results.html':{label:'Results',title:'Examination <em>Results</em>',text:'Browse D.El.Ed. student honours and result sheets by academic year.'},
 'ncte-permission.html':{label:'NCTE Permissions',title:'NCTE <em>Permissions</em>',text:'Browse the college’s scanned records and download individual pages.'},
 'contact.html':{label:'Contact',title:'Contact and <em>directions</em>',text:'Ask the college office about courses, admissions or documents.'},
 'faq.html':{label:'Admissions FAQ',parent:['course.html','Academics'],title:'Frequently asked <em>questions</em>',text:'The course, eligibility, and application documents in one place.'},
 'features.html':{label:'Explore',title:'Explore the <em>college</em>',text:'Here are the current college pages and records.'},
 '404.html':{label:'Page not found',title:'Page not <em>found</em>',text:'Here are the current college pages and records.'},
};
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const start='<!-- common-page-intro:start -->',end='<!-- common-page-intro:end -->';
const sep='<span aria-hidden="true">/</span>';
const stripIntro=page=>page.replace(/^(\s*)(<section|<header)\b[^>]*>[\s\S]*?<\/(?:section|header)>/, '$1');
const sheet=/<link rel="stylesheet" href="[^"]*assets\/page-header\.css\?v=\d+">/;
for(const [name,data] of Object.entries(pages)){
 const file=path.join(root,name), base=name==='404.html'?missingBase:'';
 let html=fs.readFileSync(file,'utf8');
 const css='<link rel="stylesheet" href="'+base+'assets/page-header.css?v=1">';
 html=sheet.test(html)?html.replace(sheet,css):html.replace('</head>',css+'</head>');
 const crumbs=(name==='index.html'?'':('<a href="'+base+'index.html">Home</a>'+sep+(data.parent?'<a href="'+data.parent[0]+'">'+e(data.parent[1])+'</a>'+sep:'')))+'<span aria-current="page">'+e(data.label)+'</span>';
 const photo=data.photo||[base+'assets/page-header-campus.webp',952,313,''];
 const actions=!data.actions?'':'<div class="page-banner-actions">'+data.actions.map(([href,label,arrow],i)=>'<a'+(!i?' class="page-banner-primary"':'')+' href="'+e(href)+'">'+e(label)+' <span aria-hidden="true">'+arrow+'</span></a>').join('')+'</div>';
 const hero=start+'<section class="shared-page-banner'+(data.photo?' shared-page-banner-photo':'')+'" aria-labelledby="page-banner-title"><div class="page-banner-inner"><div class="page-banner-copy"><nav class="page-banner-breadcrumb" aria-label="Breadcrumb">'+crumbs+'</nav><h1 id="page-banner-title">'+data.title+'</h1><p class="page-banner-summary">'+e(data.text)+'</p>'+actions+'</div><figure class="page-banner-art"><img src="'+e(photo[0])+'" width="'+photo[1]+'" height="'+photo[2]+'" alt="'+e(photo[3])+'" fetchpriority="high" decoding="async"></figure></div></section>'+end;
 if(html.includes(start)){
   const i=html.indexOf(start),j=html.indexOf(end,i);assert(j>i,name);
   html=html.slice(0,i)+hero+html.slice(j+end.length);
 }else{
   const boundary=html.indexOf('<main id="main">')+'<main id="main">'.length;
   assert(boundary>='<main id="main">'.length,name);
   let body=html.slice(boundary);
   if(name==='results.html'){
     const mark='<!-- results-archive:start -->';assert(body.startsWith(mark),name);
     // The results generator owns the year controls and archive, not the display banner.
     const previous=body.slice(mark.length);
     if(previous.startsWith('<section class="exam-hero">')){
       const nav=previous.match(/<nav class="exam-jumps"[\s\S]*?<\/nav>/);
       assert(nav,name);
       body=mark+stripIntro(previous).replace('<div class="wrap exam-results">','<div class="wrap exam-results"><div class="exam-jump-row">'+nav[0]+'</div>');
     }
   }else{
     const next=stripIntro(body);assert(next!==body,name);body=next;
   }
   html=html.slice(0,boundary)+hero+body;
 }
 assert((html.match(/<h1\b/g)||[]).length===1,name+' should have one h1');
 fs.writeFileSync(file,html);
}
