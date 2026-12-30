{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let L=localStorage.getItem('lang')==='en'?'en':'ar';
const t=o=>o[L];
// Phones and slow or data-saving connections get the smaller files in media/s.
const net=navigator.connection||{},phone=Math.min(screen.width,screen.height)<=500;
const light=phone||net.saveData||(net.downlink&&net.downlink<3)||/2g|3g/.test(net.effectiveType||'');
// Cloudflare Pages ignores range requests, which iPhones need for video, so there the videos come from GitHub Pages.
const vids=location.hostname.endsWith('.pages.dev')?'https://ahmedmahmoud05.github.io/ahmed-nasser/media/':'media/';
const src=f=>`${vids}${light?'s/':''}${f}.mp4`;

// k: t = travel, a = ads, q = Quran. Each language: title, what it is, what Ahmed did.
const works={
 'canada':{k:'t',c:'c-canada',yt:'7GThS6ALIEs',ar:['كندا، أرض الدب القطبي','مقدمة حلقة لقناة يوسف الملحم','مونتاج وخرائط وصوت'],en:['Canada, polar bear country','Episode opening for Yousef Almulhim','Edit, maps, sound']},
 'afsc':{k:'a',c:'c-afsc',ar:['AFSC','برومو شركة حلول ذكية','مونتاج وفيديو بالذكاء الاصطناعي'],en:['AFSC','Promo for a smart-systems company','Edit, AI video']},
 'indonesia':{k:'t',c:'c-indonesia',yt:'-IuaJQ81al8',ar:['إندونيسيا','مقدمة حلقة لقناة يوسف الملحم','مونتاج وصوت'],en:['Indonesia','Episode opening for Yousef Almulhim','Edit, sound']},
 'venus-automation':{k:'a',c:'tall',ar:['أتمتة الأعمال','فينوس، فيديو بالذكاء الاصطناعي'],en:['Business automation','Venus, AI video']},
 'venus-apps':{k:'a',c:'tall',ar:['تطبيقات فينوس','موشن جرافيك'],en:['Venus apps','Motion graphics']},
 'mahara-voice':{k:'a',c:'tall',ar:['الصوت هو هويتك','بودكاست مهارة'],en:['Your voice is your identity','Mahara podcast']},
 'venus-store':{k:'a',c:'tall',ar:['عرض اليوم الوطني','فينوس، فيديو بالذكاء الاصطناعي'],en:['National Day offer','Venus, AI video']},
 'venus-reel':{k:'a',c:'tall',ar:['ليش تفشل التطبيقات؟','فينوس، ريل متحدث'],en:['Why do apps fail?','Venus, talking-head reel']},
 'mahara-delay':{k:'a',c:'tall',ar:['التسويف','بودكاست مهارة'],en:['Procrastination','Mahara podcast']},
 'yasin':{k:'q',c:'c-quran',ar:['سورة يس','تلاوة القارئ وليد عبد الله الشريهي','مونتاج وتزامن الآيات مع التلاوة'],en:['Surah Ya-Sin','Recited by Waleed Abdullah Alshuraihi','Edit, verses timed to the recitation']},
 'empty-quarter':{k:'t',c:'third',yt:'zF7pqYKQP5Q',ar:['الربع الخالي','الحلقة الكاملة: \u2066472,579\u2069 مشاهدة','مونتاج وموشن وصوت'],en:['Empty Quarter','Full episode: 472,579 views','Edit, motion, sound']},
 'founding-day':{k:'a',c:'third',ar:['يوم التأسيس السعودي','كولاج متحرك، بصوت \u2066@alboshraaaa\u2069','تصميم وموشن وهندسة صوت'],en:['Saudi Founding Day','Animated collage, voiced by @alboshraaaa','Design, motion, audio engineering']},
 'zanzibar':{k:'t',c:'third',yt:'KOum-yfggbY',ar:['زنجبار وبيمبا','مقدمة حلقة لقناة يوسف الملحم','مونتاج وخريطة وصوت'],en:['Zanzibar and Pemba','Episode opening for Yousef Almulhim','Edit, map, sound']}
};
// Opening montage: seconds, label, the work it belongs to.
const reel=[[2.8,'كندا','CANADA','canada'],[2.933,'AFSC','PROMO','afsc'],[3.433,'إندونيسيا','INDONESIA','indonesia'],[2.633,'فينوس','VENUS','venus-automation'],[2.6,'الربع الخالي','EMPTY QUARTER','empty-quarter'],[3.233,'يوم التأسيس','FOUNDING DAY','founding-day'],[2.7,'زنجبار','ZANZIBAR','zanzibar'],[2.4,'مهارة','MAHARA PODCAST','mahara-voice'],[2.8,'الخرائط','MAPS','']];
const maps=[['canada','وينيبيغ على خريطة كندا','Winnipeg on the map'],['route','وينيبيغ إلى تشرشل','Winnipeg to Churchill'],['ice','الجليد شهرًا بشهر','Sea ice, month by month'],['bears','الدببة تخرج إلى الجليد','Bears head out on the ice'],['river','نهر تشرشل والخليج','Churchill River and the bay'],['rockies','إميرالد ليك إلى بحيرة لويس','Emerald Lake to Lake Louise']];
const eps=[['zF7pqYKQP5Q','البحث عن المجهول في الربع الخالي','Into the Empty Quarter, part 1','2:33:45','472,579'],['lf4WzRN76Wg','من السعودية إلى أوروبا بالسيارة','Saudi Arabia to Europe by car','55:06','87,236'],['BMlk-jpB9FA','عبور الربع الخالي، الفيلم','Crossing the Empty Quarter, the film','1:41:40','62,192'],['K9ZbPmUU-H0','قرية ذعبلوتن المعزولة','The isolated village of Dhabluten','1:50:21','56,157']];
const jobs=[
 ['مونتير ومنتج يوتيوب','يوسف أحمد الملحم','أكتوبر 2025 حتى الآن','YouTube editor and producer','Yousef Ahmed Almulhim','Oct 2025 to present'],
 ['مونتير ومصمم موشن','فينوس للحلول الرقمية','أغسطس 2025 حتى الآن','Editor and motion designer','Venus Digital Solutions','Aug 2025 to present'],
 ['مهندس صوت','استوديو ورد','فبراير 2025 حتى الآن','Audio engineer','Ward Audio Studio','Feb 2025 to present','تلاوات لكثير من القرّاء، تغطي القرآن الكريم كله تقريبًا','Recitations by many reciters, covering nearly the whole Quran'],
 ['منتج وسائط متعددة','مجرتنا للاستشارات الإدارية','ديسمبر 2024 إلى أبريل 2026','Multimedia producer','Majrtna Management Consulting','Dec 2024 to Apr 2026'],
 ['مونتير فيديو وبودكاست','عمل حر، ومنه بودكاست أفضل','سبتمبر 2023 حتى الآن','Video and podcast editor','Freelance, including Afdal Podcast','Sep 2023 to present']];

// The name fills the line the way an Arabic calligrapher would: by stretching the kashida.
const name=$('#name span');
let run=0;
function fit(grow){
 const id=++run,box=$('#name'),cs=getComputedStyle(box),W=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 const two=innerWidth<=760,ar=L==='ar';
 const lines=ar?(two?[['أح','مد'],['نا','صر']].map((_,i)=>i?n=>'ن'+'ـ'.repeat(n)+'اصر':n=>'أح'+'ـ'.repeat(n)+'مد'):[n=>'أح'+'ـ'.repeat(Math.ceil(n/2))+'مد ن'+'ـ'.repeat(n>>1)+'اصر'])
  :(two?['AHMED','NASSER']:['AHMED NASSER']).map(s=>()=>s);
 name.innerHTML='';box.style.fontSize='100px';
 const els=lines.map(()=>{const e=document.createElement('span');e.style.display='inline-block';const r=document.createElement('span');r.append(e);name.append(r);return e});
 els.forEach((e,i)=>e.textContent=lines[i](0));
 const wide=Math.max(...els.map(e=>e.offsetWidth));
 const size=Math.min(W/(wide/100)/(ar?(two?1.45:1.75):1.3),innerHeight*.3);
 box.style.fontSize=size+'px';
 els.forEach((e,i)=>{
  if(!ar){const n=e.textContent.length,w=e.offsetWidth,gap=(W-w)/(n-1);e.style.letterSpacing=gap+'px';e.style.marginInlineEnd=-gap+'px';return}
  let n=0;while(n<200){e.textContent=lines[i](n+1);if(e.offsetWidth>W)break;n++}
  e.textContent=lines[i](n);const s=W/e.offsetWidth;e.style.transformOrigin='100% 50%';e.style.transform=`scaleX(${s})`;
  if(!grow||still)return;
  const t0=performance.now(),step=now=>{if(id!==run)return;const p=Math.max(0,Math.min(1,(now-t0)/1100)),q=1-(1-p)**4;e.textContent=lines[i](Math.round(n*q));if(p<1)requestAnimationFrame(step)};
  e.textContent=lines[i](0);requestAnimationFrame(step);
 });
}

const tile=([id,w])=>{const[a,b,c]=t(w);return`<button type="button" class="cut ${w.c}" data-id="${id}" data-k="${w.k}"><img src="media/${id}.jpg" alt="" loading="lazy"><video data-src="${vids}loop-${id}.mp4" muted loop playsinline preload="none" aria-hidden="true"></video><span><strong>${a}</strong><small>${b}</small>${c?`<small>${c}</small>`:''}</span></button>`};

// Each WhatsApp link opens with a message that already says where the visitor came from.
let shown='';
function links(){
 const ar=L==='ar',v=$('#iv').value,h=$('#ih').value,w=works[shown];
 const msg={
  '':ar?'السلام عليكم أحمد، شفت أعمالك وحابب نشتغل سوا.':'Hi Ahmed, I saw your work and would like to work with you.',
  cost:ar?`السلام عليكم أحمد، شفت أعمالك. عدد الفيديوهات في الشهر: ${v}، وساعات المونتاج للفيديو: ${h}. حابب نشتغل سوا.`:`Hi Ahmed, I saw your work. Videos a month: ${v}. Editing hours per video: ${h}. I would like to work with you.`,
  like:w?(ar?`السلام عليكم أحمد، شفت «${w.ar[0]}» في موقعك وحابب عمل مثله.`:`Hi Ahmed, I saw "${w.en[0]}" on your site and would like something like it.`):''};
 $$('.wa').forEach(a=>a.href='https://wa.me/201278192388?text='+encodeURIComponent(msg[a.dataset.msg||'']));
}
const plural=new Intl.PluralRules('ar');
function cost(){
 const v=+$('#iv').value,h=+$('#ih').value,y=v*h*12,d=Math.max(1,Math.round(y/8)),ar=L==='ar',n=x=>x.toLocaleString('en-US');
 $('#ov').textContent=v;$('#oh').textContent=h;$('#hrs').textContent=n(y);
 $('#hrsw').textContent=ar?(plural.select(y)==='few'?'ساعات في السنة':'ساعة في السنة'):'hours a year';
 const days={one:'يوم عمل واحد',two:'يوما عمل',few:n(d)+' أيام عمل'}[plural.select(d)]||n(d)+' يوم عمل';
 $('#days').textContent=ar?`أي ${days} من 8 ساعات، لا تصوّر فيها ولا تكتب ولا تقابل عميلًا.`:`That is ${n(d)} eight-hour ${d===1?'day':'days'} without filming, writing or meeting a client.`;
}
$('#iv').oninput=$('#ih').oninput=()=>{cost();links()};

// Client messages, cropped so no name, photo or link is left. File, words, translation.
const said=[
 ['trust','بس شكرًا. أنا مبسوطة منك إنك تنتبه وراي وتراجع. يعني الحمد لله اخترت الشخص اللي أثق وأعتمد عليه دايم','Thank you. I’m happy that you look out for me and double-check. Thank God I chose someone I can always trust and rely on.'],
 ['approved','أحمد، تم اعتماد الفيديو. برافو عليك. ما عندهم أي تعليق، أول مرة','Ahmed, the video is approved. Bravo. They have no comments, for the first time.'],
 ['minute','في الحقيقة رائع جدًا جدًا، شكرًا لكل دقيقة بذلت فيها إنجاز العمل','Truly wonderful. Thank you for every minute you put into this work.'],
 ['rahib','وعليكم السلام. والله رهيب، سلمت. يعطيك العافية ما قصرت','Honestly amazing, bless you. Thank you, you went all out.'],
 ['episode2','الناس أكلتني اليومين دول، كلهم بيسألوا عن الحلقة الثانية، والسبب إبداعك فيه، خلاهم يتشوقوا يشوفوا اللي بعده','People won’t leave me alone these days. They all ask about episode two, and the reason is your creativity. It made them eager to see the next one.'],
 ['fast','ما شاء الله عليك. بيعجبني فيك استجابتك، وتعديلاتك سريعة. اعتبرها ممتاز، وإن شاء الله ما في ملاحظات. راح أشوفها كمان مرة وأتأكد من كل شيء وأديك خبر','I like how responsive you are, and your revisions are fast. Consider it excellent, hopefully no notes. I’ll watch it once more, check everything and let you know.'],
 ['podcast','للأمانة الكل يمدح تطور المونتاج للبودكاست ويقولوا أفضل كما أفضل. الحمد لله مبسوطة بالنتيجة','Honestly, everyone praises how the podcast’s editing has improved, and says it keeps getting better. I’m happy with the result.'],
 ['kafu','كفو ورهيب وممتاز. يعطيك العافية','Well done, amazing, excellent. Thank you.'],
 ['happy','أنا فرحان. جميل جدًا','I’m so happy. Very beautiful.'],
 ['results','الحمد لله، بركات الله ثم بركاتك. يعطيك العافية. النتايج دي تعطينا دفعة لقدام نشتغل على نفس الرتم وأفضل إن شاء الله','Thanks to God, then to you. These results push us to keep working at the same pace, and better.'],
 ['coach','تسلم إيدك والله، شغل عظمة. شوفتهم كدا بسرعة، بس حقيقي تسلم إيدك. أنا بس من بدري وأنا برا، فهراجع عليهم تاني كدا. بس حقيقي تسلم إيدك، شغل حلو','Bless your hands, superb work. I only saw them quickly, but really, well done. I’ve been out since early, so I’ll go over them again. Really, well done, lovely work.'],
 ['brother','أهلًا أخي، نعم الفيديو رائع، أرسلته للعميل ولننتظر رأيه',''],
 ['wow','واو واو واو','' ],
 ['excellent','تو سمعتها وشفتها، ممتازة. يعطيك ألف عافية','Just listened to it and watched it, excellent. A thousand thanks.'],
];
const saidH={approved:662,brother:202,coach:604,episode2:294,excellent:166,fast:512,happy:184,kafu:230,minute:174,podcast:268,rahib:322,results:514,trust:350,wow:184};
let filter='',mapNow=0;
function draw(grow){
 const h=document.documentElement;h.lang=L;h.dir=L==='ar'?'rtl':'ltr';
 document.title=L==='ar'?'أحمد ناصر، مونتير':'Ahmed Nasser, video editor';
 $$('[data-ar]').forEach(e=>e.textContent=e.dataset[L]);
 $$('[data-alt-ar]').forEach(e=>e.alt=L==='ar'?e.dataset.altAr:e.dataset.altEn);
 $('#name').setAttribute('aria-label',L==='ar'?'أحمد ناصر':'Ahmed Nasser');
 $('#lang').textContent=L==='ar'?'English':'العربية';$('#lang').lang=L==='ar'?'en':'ar';
 $$('[data-label-ar]').forEach(e=>e.setAttribute('aria-label',L==='ar'?e.dataset.labelAr:e.dataset.labelEn));
 links();cost();
 $('#wall').innerHTML=Object.entries(works).map(tile).join('');
 $('#maplist').innerHTML=maps.map((m,i)=>`<button type="button" data-map="${i}" aria-pressed="${i===mapNow}">${L==='ar'?m[1]:m[2]}</button>`).join('');
 $('#eps').innerHTML=eps.map(([y,a,e,d,v])=>`<tr><td><a href="https://youtu.be/${y}" target="_blank" rel="noopener">${L==='ar'?a:e}</a></td><td>${d}</td><td>${v}</td></tr>`).join('');
 $('#credits').innerHTML=jobs.map(j=>{const[r,n,d]=L==='ar'?j.slice(0,3):j.slice(3),x=j[L==='ar'?6:7];return`<dt>${r}</dt><dd>${n}${x?`<small>${x}</small>`:''}<small>${d}</small></dd>`}).join('');
 $('#shots').innerHTML=said.map(([f,ar,en])=>`<figure><img src="media/said/${f}.jpg" width="1080" height="${saidH[f]}" loading="lazy" alt="${L==='ar'?ar:en?'Client message in Arabic':f==='wow'?'wow wow wow':'Hello brother, yes, the video is great. I forwarded it to the client, let’s see the feedback.'}">${L==='en'&&en?`<figcaption>${en}</figcaption>`:''}</figure>`).join('');
 setFilter(filter);watch();last=-1;label();pauseLabel();fit(grow);
}

// Opening
const hero=$('#hero');hero.src=phone&&innerHeight>innerWidth?vids+'s/hero-tall.mp4':src('hero');let last=-1;
function label(){
 let s=hero.currentTime,i=0;while(i<reel.length-1&&s>=reel[i][0])s-=reel[i++][0];
 if(i===last)return;last=i;const[,a,e,id]=reel[i];
 $('#nowtag b').textContent=a;$('#nowtag i').textContent=e;
 $('#nowhint').textContent=id?(L==='ar'?'شاهده بالصوت':'Watch with sound'):(L==='ar'?'شاهد الخرائط':'See the maps');
 $('#nowbtn').dataset.id=id;
}
const pauseLabel=()=>{$('#pause').classList.toggle('off',hero.paused);$('#pause').setAttribute('aria-label',hero.paused?(L==='ar'?'تشغيل الخلفية':'Play background'):(L==='ar'?'إيقاف الخلفية':'Pause background'))};
const tick=()=>{label();if(!hero.paused)requestAnimationFrame(tick)};
let held=still;
hero.onplay=()=>{pauseLabel();tick()};hero.onpause=pauseLabel;
$('#pause').onclick=()=>{held=!hero.paused;held?hero.pause():hero.play()};
$('#nowbtn').onclick=e=>{const id=e.currentTarget.dataset.id;id?open(id):$('#maps').scrollIntoView()};
new IntersectionObserver(([e])=>{if(held||$('#player').open)return;e.isIntersecting?hero.play().catch(()=>{}):hero.pause()}).observe(hero);

// Work wall: plays on hover, or when centred on touch screens.
function play(el,on){const v=el.querySelector('video');if(on){if(!v.src)v.src=v.dataset.src;v.play().then(()=>v.classList.add('on')).catch(()=>{})}else{v.classList.remove('on');v.pause()}}
const wall=$('#wall'),touch=matchMedia('(hover: none)').matches;
let io;
function watch(){
 if(still)return;
 if(touch){io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>play(e.target,e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});$$('.cut').forEach(c=>io.observe(c))}
 else $$('.cut').forEach(c=>{c.onmouseenter=c.onfocus=()=>play(c,true);c.onmouseleave=c.onblur=()=>play(c,false)});
}
wall.onclick=e=>{const c=e.target.closest('.cut');if(c)open(c.dataset.id)};
function setFilter(f){filter=f;$$('.filter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));$$('.cut').forEach(c=>c.classList.toggle('dim',!!f&&c.dataset.k!==f))}
$('.filter').onclick=e=>{const b=e.target.closest('button');if(b)setFilter(b.dataset.f)};

// Maps
const map=$('#map');let mapSeen=false;
function showMap(i,go=true){mapNow=i;const m=maps[i][0];map.poster=`media/map-${m}.jpg`;map.src=src('map-'+m);$$('#maplist button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));if(go)map.play().catch(()=>{})}
map.onended=()=>{if(!still)showMap((mapNow+1)%maps.length)};
$('#maplist').onclick=e=>{const b=e.target.closest('button');if(b)showMap(+b.dataset.map)};
new IntersectionObserver(([e])=>{if($('#player').open)return;if(e.isIntersecting){if(!mapSeen){mapSeen=true;showMap(mapNow,!still)}else if(!still)map.play().catch(()=>{})}else map.pause()},{threshold:.25}).observe(map);

// Timeline of the Canada episode
const END=5133.5,tl=$('#tl'),scrub=$('#scrub');
function drawTl(){
 const W=tl.clientWidth,H=tl.clientHeight,r=Math.min(2,devicePixelRatio||1);if(!W)return;
 tl.width=W*r;tl.height=H*r;const g=tl.getContext('2d');g.scale(r,r);
 const rows=[...timeline.v.map(l=>['v',l]).reverse(),0,...timeline.a.map(l=>['a',l])];
 const gap=10,big=2.2,units=rows.reduce((s,x)=>s+(x&&x[1].length>300?big:x?1:0),0),u=(H-gap)/units;let y=0;
 rows.forEach((x,i)=>{
  if(!x){y+=gap;return}
  const h=u*(x[1].length>300?big:1),video=x[0]==='v';
  g.fillStyle='#ffffff0d';g.fillRect(0,y,W,h-1);
  g.fillStyle=video?(i<3?'#e4323f':'#cfe1ea'):'#7fa9bd';
  for(let j=0;j<x[1].length;j+=2){const a=x[1][j]/END*W,w=x[1][j+1]/END*W;g.fillRect(a,y,Math.max(1,w-(w>3?1:0)),h-1)}
  y+=h;
 });
}
function seek(s){
 s=Math.max(0,Math.min(5133,s));scrub.value=s;const i=Math.min(99,Math.max(0,Math.round((s-25)/51.33))),p=n=>String(n|0).padStart(2,'0');
 $('#frame').style.backgroundPosition=`${i%10/9*100}% ${(i/10|0)/9*100}%`;
 $('#head').style.left=s/END*100+'%';$('#tc').textContent=`${p(s/3600)}:${p(s/60%60)}:${p(s%60)}`;
 scrub.setAttribute('aria-valuetext',$('#tc').textContent);
}
let sweep=0;
const stop=()=>{cancelAnimationFrame(sweep);sweep=-1};
scrub.oninput=()=>{stop();seek(+scrub.value)};
scrub.onpointermove=e=>{if(e.pointerType!=='mouse')return;stop();const b=scrub.getBoundingClientRect();seek((e.clientX-b.left)/b.width*END)};
seek(3000);
new ResizeObserver(drawTl).observe(tl);
new IntersectionObserver(([e],o)=>{
 if(!e.isIntersecting)return;o.disconnect();$('#frame').classList.add('ready');
 if(still||sweep)return;const t0=performance.now(),go=now=>{const p=Math.max(0,Math.min(1,(now-t0)/9000));seek(p*3000);if(p<1)sweep=requestAnimationFrame(go)};sweep=requestAnimationFrame(go);
},{threshold:.25}).observe($('#inside'));

// Player
const dlg=$('#player'),pv=$('#player video');
function open(id){
 const w=works[id],[a,b,c]=t(w);hero.pause();map.pause();
 pv.poster=`media/${id}.jpg`;pv.src=src(id);$('#player h3').textContent=a;shown=id;links();$('#player p').textContent=[b,c].filter(Boolean).join(L==='ar'?'، ':', ');
 const y=$('#full');y.hidden=!w.yt;if(w.yt)y.href='https://youtu.be/'+w.yt;
 dlg.showModal();pv.play().catch(()=>{});
}
$('#close').onclick=()=>dlg.close();
dlg.onclose=()=>{if(dlg.open)return;pv.pause();pv.removeAttribute('src');pv.load();if(!held&&scrollY<innerHeight)hero.play().catch(()=>{});const r=map.getBoundingClientRect();if(!still&&mapSeen&&r.top<innerHeight&&r.bottom>0)map.play().catch(()=>{})};

$('#lang').onclick=()=>{L=L==='ar'?'en':'ar';localStorage.setItem('lang',L);draw(true)};
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w0){w0=innerWidth;fit()}});
draw();document.fonts.load('700 100px "IBM Plex Sans Arabic"','أحمد').finally(()=>fit(true));
}
