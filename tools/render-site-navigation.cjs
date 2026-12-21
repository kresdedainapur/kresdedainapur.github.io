const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const missingBase=process.argv[3]||'/';
assert(/^\/(?:[\w-]+\/)*$/.test(missingBase),'Expected a root-relative 404 base');
const source=fs.readFileSync(path.join(__dirname,'site-navigation.inc'),'utf8').trim();
const navigation=[
 ['index.html','Home'],['about.html','About'],['course.html','Academics'],['facilities.html','Facilities'],
 ['campus-life.html','Campus Life'],['professors.html','Faculty'],['results.html','Results'],
 ['ncte-permission.html','NCTE Permissions'],['contact.html','Contact'],
];
const original=/<div class="mast">[\s\S]*?<\/header>/;
const current=/<header class="common-top-header">[\s\S]*?<\/header>/;
for(const name of fs.readdirSync(root).filter(f=>f.endsWith('.html'))){
 const file=path.join(root,name),base=name==='404.html'?missingBase:'';
 const links=navigation.map(([href,label])=>'<a href="'+base+href+'"'+(href===name?' aria-current="page"':'')+'>'+label+'</a>').join('\n      ');
 const header=source.replaceAll('{{base}}',base).replace('{{links}}',links);
 let html=fs.readFileSync(file,'utf8');
 const old=current.test(html)?current:original;
 assert(old.test(html),name+' must have an existing top header');
 html=html.replace(old,()=>header);
 const sheet=/<link rel="stylesheet" href="[^"]*assets\/site-navigation\.css\?v=\d+">/;
 const tag='<link rel="stylesheet" href="'+base+'assets/site-navigation.css?v=20">';
 html=sheet.test(html)?html.replace(sheet,tag):html.replace('</head>',tag+'</head>');
 const icon=/<link rel="icon"[^>]*>/g;
 const touch=/<link rel="apple-touch-icon"[^>]*>/g;
 html=html.replace(icon,'').replace(touch,'').replace('</head>',
    '<link rel="icon" type="image/svg+xml" href="'+base+'assets/kres-college-favicon.svg">'+
    '<link rel="apple-touch-icon" href="'+base+'assets/kres-college-logo.png"></head>');
 if(name==='404.html'){
  // The browser resolves a GitHub Pages 404 relative to the missing URL, not 404.html.
  html=html.replace(/((?:href|src)=")[^"]*?(assets\/college\.(?:css|js)\?v=\d+")/g,'$1'+base+'$2');
 }
 fs.writeFileSync(file,html);
}
