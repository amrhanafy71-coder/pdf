const fs=require('fs'),{chromium}=require('playwright');const path=require('path');
const ar=n=>n.toLocaleString('en-US').replace(/,/g,'٬').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const face=w=>['arabic','latin'].map(s=>`@font-face{font-family:C;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname,`node_modules/@fontsource/cairo/files/cairo-${s}-${w}-normal.woff2`)).toString('base64')});unicode-range:${s=='arabic'?'U+0600-06FF,U+200C-200F,U+FB50-FEFC':'U+0000-00FF'}}`).join('');
const G=[['أولًا: التأسيس',[['تأسيس السباكة',65000],['تأسيس الكهرباء',49000],['تعديلات معمارية ومباني',22700],['تأسيس الفريون','14000','مواسير التكييف'],['المحارة',11200,'للأماكن المعدلة فقط، بدون المطبخ والحمامات']]],
['ثانيًا: التشطيب',[['السيراميك',106000],['الجبسوم بورد',61400],['الأبواب',60000,'شاملة الباب المصفح'],['الشبابيك',87800],['تشطيب السباكة',75000],['تشطيب الكهرباء',70000],['النقاشة',65000],['الديكورات',15000]]],
['ثالثًا: النثريات',[['النثريات',28000,'مولد وبنزين ونظافة ونقل الرتش وإكراميات']]]];
let T=0;const sec=([h,r])=>{const s=r.reduce((a,x)=>a+ +x[1],0);T+=s;return `<table><thead><tr><th>${h}</th><th>جنيه</th></tr></thead>${r.map(x=>`<tr><td>${x[0]}${x[2]?`<small>${x[2]}</small>`:''}</td><td class=n>${ar(+x[1])}</td></tr>`).join('')}${r.length>1?`<tr class=s><td>المجموع</td><td class=n>${ar(s)}</td></tr>`:''}</table>`};
const [a,b,c]=G.map(sec);if(T!==730100)throw T;
const html=`<!doctype html><html lang=ar dir=rtl><meta charset=utf-8><title>مقايسة تشطيب شقة في الشروق</title><style>${face(600)}${face(800)}
@page{size:A4;margin:15mm 16mm}*{box-sizing:border-box}body{margin:0;font:600 22pt/1.45 C;color:#111}
h1{font:800 32pt/1.3 C;margin:0 0 3mm}p{margin:0 0 2mm}
.t{border:1.2mm solid #174a3c;padding:4mm 6mm;margin:6mm 0;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:23pt}.t b{font-size:33pt;color:#174a3c;white-space:nowrap}
table{width:100%;border-collapse:collapse;margin:0 0 7mm;break-inside:avoid}th{background:#174a3c;color:#fff;font-weight:800;text-align:right;padding:2mm 4mm;font-size:25pt}th:last-child{text-align:left}
td{font-size:25pt;padding:2.3mm 4mm;border-bottom:.35mm solid #999}.n{text-align:left;font-weight:800;font-size:30pt;line-height:1.3;white-space:nowrap}small{display:block;font-size:19pt;line-height:1.3}.s td{background:#e6efeb;font-weight:800;border:0}
.pb{break-before:page}h2{font:800 24pt/1.4 C;margin:0 0 2mm}li{margin-bottom:1.5mm}ul{margin:0;padding-right:11mm}</style>
<h1>مقايسة تشطيب شقة في الشروق</h1><p>المساحة في العقد ${ar(165)} متر، والصافي ${ar(125)} متر</p><p>${ar(2)} حمام ومطبخ</p>
<div class=t><span>التكلفة الإجمالية</span><b>${ar(T)} جنيه</b></div>${a}
<div class=pb></div>${b}
<div class=pb></div>${c}<div class=t><span>التكلفة الإجمالية</span><b>${ar(T)} جنيه</b></div>
<h2>ملاحظات</h2><ul><li>السعر لا يشمل نسبة المكتب.</li><li>تم شراء مولد لأن الكهرباء لم تدخل الشقة بعد.</li><li>الخلاطات دفن في الحمامين، وحمام منهما قاعدته معلقة.</li><li>سيراميك الريسبشن والمطبخ ${ar(60)}&nbsp;×&nbsp;${ar(60)}، والغرف ${ar(15)}&nbsp;×&nbsp;${ar(75)}، والحوائط ${ar(30)}&nbsp;×&nbsp;${ar(60)}.</li><li>مدة التنفيذ من ${ar(1)} أكتوبر إلى ${ar(15)} ديسمبر.</li><li>المصدر: فيديو لصفحة <bdi>me.interior.designs</bdi> بتاريخ ${ar(27)} ديسمبر ${'٢٠٢٦'}.</li></ul>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage();await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.pdf({path:path.join(__dirname,'moqaysa-shorouk.pdf'),preferCSSPageSize:true,printBackground:true});await br.close()})()
