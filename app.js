const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get:(k,d)=>JSON.parse(localStorage.getItem('oia_'+k)||JSON.stringify(d)),set:(k,v)=>localStorage.setItem('oia_'+k,JSON.stringify(v))};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2800)}

/* ===== بيانات وهمية ===== */
const SERVICES=[
{id:'anx',i:'🌊',t:'القلق ونوبات الهلع',d:'نساعدك على فهم القلق وتهدئة جسدك وأفكارك بأدوات عملية.'},
{id:'dep',i:'🌤️',t:'الاكتئاب واضطرابات المزاج',d:'علاج دوائي ونفسي متكامل يعيد لك الطاقة والمعنى.'},
{id:'ocd',i:'🔁',t:'الوسواس القهري',d:'علاج التعرض ومنع الاستجابة (ERP) المثبت علمياً.'},
{id:'adhd',i:'⚡',t:'فرط الحركة وتشتت الانتباه',d:'تقييم شامل وخطة للكبار والصغار.'},
{id:'kids',i:'🧸',t:'الطب النفسي للأطفال والمراهقين',d:'بيئة آمنة ولطيفة، وإشراك الأسرة في العلاج.'},
{id:'fam',i:'🤝',t:'العلاج الأسري والزوجي',d:'نعيد بناء التواصل والثقة داخل البيت.'},
{id:'add',i:'🌱',t:'علاج الإدمان والتعافي',d:'برامج سرية للتعافي ومنع الانتكاس.'},
{id:'sleep',i:'🌙',t:'اضطرابات النوم',d:'استعد نومك الهادئ دون اعتماد على المنومات.'},
{id:'trauma',i:'🕊️',t:'الصدمات وما بعدها',d:'علاج EMDR والعلاج المعرفي المركز على الصدمة.'},
{id:'online',i:'🎥',t:'الجلسات عن بُعد',d:'جلستك من بيتك، بنفس الجودة والسرية.'}];
const DOCS=[
{id:1,n:'د. ريم العتيبي',r:'استشارية الطب النفسي للبالغين',s:['anx','dep','online'],y:14,l:'العربية، الإنجليزية',g:'f',p:550,c:'#5E6B62',q:'أؤمن أن كل إنسان يستحق أن يُسمع دون أحكام.'},
{id:2,n:'د. فيصل الشهري',r:'استشاري الطب النفسي للأطفال والمراهقين',s:['kids','adhd'],y:11,l:'العربية، الإنجليزية',g:'m',p:600,c:'#7C8FB0',q:'الطفل لا يحتاج إصلاحاً، بل يحتاج من يفهمه.'},
{id:3,n:'أ. نورة القحطاني',r:'أخصائية العلاج المعرفي السلوكي',s:['anx','ocd','dep','online'],y:8,l:'العربية',g:'f',p:350,c:'#B48E7A',q:'الأفكار ليست حقائق، ونستطيع معاً أن نعيد ترتيبها.'},
{id:4,n:'د. عبدالله الزهراني',r:'استشاري طب الإدمان والتعافي',s:['add'],y:16,l:'العربية، الإنجليزية',g:'m',p:650,c:'#4F6F68',q:'التعافي ممكن، وأول خطوة فيه شجاعة.'},
{id:5,n:'أ. لمى الحربي',r:'أخصائية العلاج الأسري والزوجي',s:['fam','online'],y:9,l:'العربية، الفرنسية',g:'f',p:450,c:'#9A86B8',q:'البيت الهادئ يبدأ بحوار صادق.'},
{id:6,n:'د. خالد المطيري',r:'استشاري اضطرابات النوم والصدمات',s:['sleep','trauma'],y:12,l:'العربية، الإنجليزية',g:'m',p:550,c:'#6E7F86',q:'الجروح غير المرئية تستحق علاجاً حقيقياً.'},
{id:7,n:'د. سارة الدوسري',r:'استشارية الطب النفسي للنساء وما بعد الولادة',s:['dep','anx','online'],y:10,l:'العربية، الإنجليزية',g:'f',p:550,c:'#C08B8B',q:'الأمومة جميلة، ومتعبة أحياناً، وهذا طبيعي.'},
{id:8,n:'أ. ماجد السبيعي',r:'أخصائي نفسي إكلينيكي',s:['ocd','trauma'],y:7,l:'العربية',g:'m',p:350,c:'#8A9A7B',q:'لا يوجد سؤال سخيف في غرفة العلاج.'}];
const MOODS=[
{t:'مرهق',c:'#CFE0D8',m:'الإرهاق رسالة من جسدك أنه يحتاج رعاية، لا أنك ضعيف.',s:'dep'},
{t:'قلق',c:'#D9D5F0',m:'القلق مزعج، لكنه قابل للعلاج تماماً. لست وحدك فيه.',s:'anx'},
{t:'حزين',c:'#E6DCCB',m:'من حقك أن تحزن. ومن حقك أيضاً أن تجد من يسمعك.',s:'dep'},
{t:'متوتر',c:'#F5D9C8',m:'التوتر المستمر يستحق انتباهك. لنتحدث عنه.',s:'anx'},
{t:'فضولي فقط',c:'#E3E9DF',m:'جميل! الاهتمام بصحتك النفسية قبل الأزمات قمة الوعي.',s:'online'}];
const STORIES=[['كنت أظن أن القلق جزء من شخصيتي. اليوم أعيش بهدوء لم أعرفه من قبل.','م. ع، 29 سنة'],['أول جلسة كانت أصعب خطوة، وأفضل قرار اتخذته.','س. ح، 34 سنة'],['ابني تغيّر، وتغيّرت علاقتنا معه بفضل العلاج الأسري.','أم خالد'],['لم أشعر لحظة أنني "حالة". شعرت أنني إنسان.','ف. ق، 41 سنة']];
const FAQ=[['هل زيارة الطبيب النفسي تعني أني مجنون؟','أبداً. الصحة النفسية مثل الجسدية تماماً، وزيارة الطبيب النفسي وعي وشجاعة.'],['هل الجلسة سرية؟','نعم، سرية تامة. لا يطّلع على ملفك إلا طبيبك المعالج.'],['ما الفرق بين الطبيب النفسي والأخصائي النفسي؟','الطبيب النفسي يشخّص ويصف الأدوية عند الحاجة، والأخصائي يقدم العلاج بالكلام والجلسات. وغالباً يعملان معاً.'],['هل تُصرف أدوية من الجلسة الأولى؟','ليس بالضرورة. القرار يعتمد على التقييم، وكثير من الحالات تتحسن بالعلاج النفسي وحده.'],['هل الجلسات عن بُعد فعّالة؟','نعم، الدراسات تُظهر فعالية مماثلة للحضوري في أغلب الحالات.'],['هل تقبلون التأمين؟','نتعامل مع أغلب شركات التأمين. تواصل معنا للتأكد من تغطيتك.']];
const PHQ=['قلة الاهتمام أو المتعة في القيام بالأشياء','الشعور بالحزن أو الاكتئاب أو اليأس','صعوبة في النوم أو النوم أكثر من اللازم','الشعور بالتعب أو قلة الطاقة','ضعف الشهية أو الإفراط في الأكل','الشعور بالسوء تجاه نفسك أو أنك فاشل أو خذلت نفسك أو عائلتك','صعوبة في التركيز على الأشياء مثل القراءة أو مشاهدة التلفاز','بطء في الحركة أو الكلام لاحظه الآخرون، أو العكس: تململ وحركة زائدة','أفكار بأنه من الأفضل لو كنت ميتاً أو أفكار بإيذاء نفسك'];
const GAD=['الشعور بالتوتر أو القلق أو العصبية','عدم القدرة على إيقاف القلق أو التحكم فيه','القلق المفرط حول أمور مختلفة','صعوبة في الاسترخاء','التململ لدرجة صعوبة البقاء جالساً','سهولة الانزعاج أو الغضب','الشعور بالخوف كأن شيئاً فظيعاً قد يحدث'];
const ANS=['أبداً','عدة أيام','أكثر من نصف الأيام','تقريباً كل يوم'];
const svc=id=>SERVICES.find(s=>s.id===id), initials=n=>n.replace(/^(د|أ)\. /,'').split(' ').map(w=>w.replace(/^ال/,'')[0]).join(' ');
const nextSlot=d=>{const x=new Date();x.setDate(x.getDate()+((d.id*3)%5)+1);if(x.getDay()===5)x.setDate(x.getDate()+1);return x.toLocaleDateString('ar-SA-u-ca-gregory',{weekday:'long',day:'numeric',month:'long'})};

/* ===== Render ===== */
$('#bento').innerHTML=SERVICES.map(s=>`<button class="svc" data-svc="${s.id}"><i>${s.i}</i><h3>${s.t}</h3><p>${s.d}</p></button>`).join('');
$('#stories').innerHTML=STORIES.map(([t,a])=>`<div class="story">«${t}»<small>${a}</small></div>`).join('');
$('#faqList').innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#moodRow').innerHTML=MOODS.map((m,i)=>`<button data-mood="${i}" style="background:${m.c}">${m.t}</button>`).join('');
const FILT=[['all','الكل'],['f','طبيبات'],['m','أطباء'],['online','عن بُعد'],['kids','أطفال']];let filt='all';
function renderDocs(){
  $('#docFilters').innerHTML=FILT.map(([k,t])=>`<button class="chip ${k===filt?'on':''}" data-f="${k}">${t}</button>`).join('');
  $('#docTrack').innerHTML=DOCS.filter(d=>filt==='all'||d.g===filt||d.s.includes(filt)).map(d=>`<article class="doc" data-doc="${d.id}" tabindex="0"><div class="avatar" style="background:${d.c}">${initials(d.n)}</div><h3>${d.n}</h3><small>${d.r}</small><div class="slot">أقرب موعد: ${nextSlot(d)}</div></article>`).join('');
}
renderDocs();

/* ===== Modal ===== */
const modal=$('#modal');
function open(html){$('#modalBody').innerHTML=html;if(!modal.open)modal.showModal()}
modal.querySelector('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});

/* ===== Events (delegation) ===== */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-book],[data-svc],[data-doc],[data-f],[data-mood],[data-test]');if(!t)return;
  if(t.dataset.book!==undefined)return booking({svc:t.dataset.svcid,doc:t.dataset.docid&&+t.dataset.docid});
  if(t.dataset.svc){const s=svc(t.dataset.svc);const ds=DOCS.filter(d=>d.s.includes(s.id));return open(`<p class="eyebrow">خدمة</p><h2>${s.i} ${s.t}</h2><p>${s.d}</p><p class="muted">نبدأ بجلسة تقييم شاملة، ثم نضع معك خطة علاجية واضحة. معظم الخطط تمتد بين 6 و12 جلسة حسب الحالة.</p><h3 style="margin-top:1rem">المختصون</h3><p>${ds.map(d=>d.n).join('، ')}</p><div class="row"><button class="btn" data-book data-svcid="${s.id}">احجز لهذه الخدمة</button></div>`)}
  if(t.dataset.doc){const d=DOCS.find(x=>x.id==t.dataset.doc);return open(`<div class="avatar" style="background:${d.c}">${initials(d.n)}</div><h2>${d.n}</h2><p class="tag">${d.r} · ${d.y} سنة خبرة · ${d.l}</p><p style="font:italic 1.3rem Amiri;margin:1rem 0">«${d.q}»</p><p><b>الاهتمامات العلاجية:</b> ${d.s.map(x=>svc(x).t).join('، ')}</p><p><b>سعر الجلسة:</b> ${d.p} ر.س · ⭐ 4.${9-d.id%3}</p><div class="slot">أقرب موعد: ${nextSlot(d)}</div><div class="row"><button class="btn" data-book data-docid="${d.id}">احجز مع ${d.n.split(' ')[1]}</button></div>`)}
  if(t.dataset.f){filt=t.dataset.f;return renderDocs()}
  if(t.dataset.mood){const m=MOODS[t.dataset.mood];$$('#moodRow button').forEach(b=>b.classList.toggle('on',b===t));$('#mood').style.background=m.c+'66';const d=DOCS.find(x=>x.s.includes(m.s));const r=$('#moodResult');r.hidden=false;r.innerHTML=`<p style="font:italic 1.3rem Amiri">${m.m}</p><p class="muted" style="margin:1rem 0">نقترح عليك: <b>${svc(m.s).t}</b> مع <b>${d.n}</b></p><button class="btn" data-book data-svcid="${m.s}" data-docid="${d.id}">احجز جلسة</button>`;r.style.animation='none';r.offsetHeight;r.style.animation='';return}
  if(t.dataset.test)return assessment(t.dataset.test);
});

/* ===== Booking wizard ===== */
function booking(pre={}){
  const user=store.get('user',null);
  const b={svc:pre.svc||null,doc:pre.doc||null,date:null,time:null,type:null,name:user?.name||'',phone:user?.phone||'',email:user?.email||'',first:'نعم',notes:''};
  let step=b.svc?(b.doc?2:1):0;
  const titles=['ما الذي تحتاجه؟','اختر الطبيب','اختر الموعد','نوع الجلسة','بياناتك','مراجعة وتأكيد'];
  const days=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);return d});
  function draw(){
    let h=`<p class="eyebrow">الخطوة ${step+1} من 6</p><h2>${titles[step]}</h2><div class="progress"><i style="width:${(step+1)/6*100}%"></i></div>`;
    if(step===0)h+=`<div class="opts">${SERVICES.map(s=>`<button class="opt ${b.svc===s.id?'on':''}" data-v="${s.id}">${s.i} ${s.t}</button>`).join('')}<button class="opt" data-v="intro">💭 لست متأكداً، ساعدوني (استشارة تمهيدية مجانية 15 دقيقة)</button></div>`;
    if(step===1){const list=b.svc&&b.svc!=='intro'?DOCS.filter(d=>d.s.includes(b.svc)):DOCS;h+=`<div class="opts"><button class="opt" data-v="any">✨ أقرب موعد مع أي طبيب</button>${list.map(d=>`<button class="opt ${b.doc===d.id?'on':''}" data-v="${d.id}"><b>${d.n}</b><br><small class="tag">${d.r} · ${d.p} ر.س</small></button>`).join('')}</div>`}
    if(step===2){h+=`<div class="days">${days.map((d,i)=>`<button class="day ${b.date===i?'on':''}" data-day="${i}" ${d.getDay()===5||(i*7+(b.doc||1))%6===0?'disabled':''}>${d.toLocaleDateString('ar-SA-u-ca-gregory',{weekday:'short'})}<br><b>${d.getDate()}</b></button>`).join('')}</div>`;if(b.date!==null)h+=`<p class="muted">الأوقات المتاحة:</p><div class="times">${['10:00','11:30','13:00','16:00','17:30','19:00','20:30'].filter((_,i)=>(i+b.date)%3).map(t=>`<button class="chip ${b.time===t?'on':''}" data-time="${t}">${t}</button>`).join('')}</div>`}
    if(step===3)h+=`<div class="opts">${[['in','🏥 حضوري في العيادة'],['video','🎥 مكالمة فيديو'],['voice','📞 مكالمة صوتية']].map(([k,t])=>`<button class="opt ${b.type===k?'on':''}" data-v="${k}">${t}</button>`).join('')}</div>`;
    if(step===4)h+=`<form id="bf" novalidate><label>الاسم الكامل</label><input name="name" value="${b.name}" required><div class="err"></div><label>رقم الجوال</label><input name="phone" dir="ltr" placeholder="05XXXXXXXX" value="${b.phone}"><div class="err"></div><label>البريد الإلكتروني</label><input name="email" type="email" dir="ltr" value="${b.email}"><div class="err"></div><label>ملاحظات (اختياري)</label><textarea name="notes" rows="2">${b.notes}</textarea><label style="display:flex;gap:.5rem;align-items:center"><input type="checkbox" name="agree" style="width:auto"> أوافق على سياسة الخصوصية</label><div class="err"></div></form>`;
    if(step===5){const d=DOCS.find(x=>x.id===b.doc);h+=`<div class="opts"><div class="opt"><b>الخدمة:</b> ${b.svc==='intro'?'استشارة تمهيدية':svc(b.svc).t}</div><div class="opt"><b>الطبيب:</b> ${d.n}</div><div class="opt"><b>الموعد:</b> ${fmt(days[b.date])} · ${b.time}</div><div class="opt"><b>النوع:</b> ${{in:'حضوري',video:'فيديو',voice:'صوتية'}[b.type]}</div><div class="opt"><b>السعر:</b> ${b.svc==='intro'?'مجاناً':d.p+' ر.س'}</div></div>`}
    h+=`<div class="row">${step?'<button class="btn ghost" id="back">رجوع</button>':'<span></span>'}<button class="btn" id="next">${step===5?'تأكيد الحجز':'التالي'}</button></div>`;
    open(h);
    $$('#modalBody .opt[data-v]').forEach(o=>o.onclick=()=>{const v=o.dataset.v;if(step===0)b.svc=v;if(step===1)b.doc=v==='any'?DOCS.find(d=>b.svc==='intro'||!b.svc||d.s.includes(b.svc)).id:+v;if(step===3)b.type=v;step++;draw()});
    $$('#modalBody .day').forEach(o=>o.onclick=()=>{b.date=+o.dataset.day;b.time=null;draw()});
    $$('#modalBody [data-time]').forEach(o=>o.onclick=()=>{b.time=o.dataset.time;draw()});
    $('#back')&&($('#back').onclick=()=>{step--;draw()});
    $('#next').onclick=async e=>{
      if(step===0&&!b.svc||step===1&&!b.doc||step===3&&!b.type)return toast('اختر أحد الخيارات للمتابعة');
      if(step===2&&!b.time)return toast('اختر اليوم والوقت');
      if(step===4){const f=$('#bf'),errs=$$('#bf .err');errs.forEach(x=>x.textContent='');let ok=true;
        Object.assign(b,{name:f.name.value.trim(),phone:f.phone.value.trim(),email:f.email.value.trim(),notes:f.notes.value});
        if(b.name.length<3){errs[0].textContent='اكتب اسمك الكامل';ok=false}
        if(!/^05\d{8}$/.test(b.phone)){errs[1].textContent='رقم سعودي يبدأ بـ 05 ومكون من 10 أرقام';ok=false}
        if(!/^\S+@\S+\.\S+$/.test(b.email)){errs[2].textContent='بريد إلكتروني غير صحيح';ok=false}
        if(!f.agree.checked){errs[3].textContent='الموافقة مطلوبة';ok=false}
        if(!ok)return}
      if(step===5){e.target.textContent='جارٍ التأكيد…';e.target.disabled=true;await wait(1000);return confirmB(b,days[b.date])}
      step++;draw()};
  }
  draw();
}
const fmt=d=>d.toLocaleDateString('ar-SA-u-ca-gregory',{weekday:'long',day:'numeric',month:'long'});
function confirmB(b,date){
  const [hh,mm]=b.time.split(':');date.setHours(+hh,+mm,0,0);
  const no='OIA-'+date.getFullYear()+'-'+Math.floor(1000+Math.random()*9000);
  const d=DOCS.find(x=>x.id===b.doc);
  const appt={no,doc:d.n,svc:b.svc==='intro'?'استشارة تمهيدية':svc(b.svc).t,at:date.toISOString(),type:b.type};
  store.set('appts',[...store.get('appts',[]),appt]);
  open(`<div style="text-align:center;font-size:3rem;animation:float 3s infinite">🕊️</div><h2 style="text-align:center">تم الحجز، نحن بانتظارك.</h2><div class="ticket"><p class="no">${no}</p><b>${d.n}</b><p>${appt.svc}</p><p>${fmt(date)} · ${b.time}</p></div><div class="row"><button class="btn ghost" id="ics">أضف للتقويم</button><button class="btn" id="goDash">حجوزاتي</button></div>`);
  $('#ics').onclick=()=>ics(appt);$('#goDash').onclick=dashboard;
}
function ics(a){const s=new Date(a.at),e=new Date(+s+50*60000),f=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,'');
  const blob=new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Oia//AR\r\nBEGIN:VEVENT\r\nUID:${a.no}@oia\r\nDTSTAMP:${f(new Date())}\r\nDTSTART:${f(s)}\r\nDTEND:${f(e)}\r\nSUMMARY:جلسة ${a.svc} - عيادات أويا\r\nDESCRIPTION:${a.doc} - رقم الحجز ${a.no}\r\nEND:VEVENT\r\nEND:VCALENDAR`],{type:'text/calendar'});
  const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=a.no+'.ics';l.click()}

/* ===== Auth (وهمي) ===== */
function auth(mode='login'){
  open(`<p class="eyebrow">حسابي</p><h2>${mode==='login'?'أهلاً بعودتك':'إنشاء حساب'}</h2><form id="af" novalidate>${mode==='reg'?'<label>الاسم</label><input name="name"><div class="err"></div>':''}<label>رقم الجوال</label><input name="phone" dir="ltr" placeholder="05XXXXXXXX"><div class="err"></div>${mode==='reg'?'<label>البريد الإلكتروني</label><input name="email" dir="ltr"><div class="err"></div>':''}<div class="row"><button type="button" class="btn ghost" id="sw">${mode==='login'?'ليس لدي حساب':'لدي حساب'}</button><button class="btn">إرسال رمز التحقق</button></div></form>`);
  $('#sw').onclick=()=>auth(mode==='login'?'reg':'login');
  $('#af').onsubmit=async e=>{e.preventDefault();const f=e.target,er=$$('#af .err');er.forEach(x=>x.textContent='');
    const phone=f.phone.value.trim();let ok=true;
    if(mode==='reg'&&f.name.value.trim().length<3){er[0].textContent='اكتب اسمك';ok=false}
    if(!/^05\d{8}$/.test(phone)){er[mode==='reg'?1:0].textContent='رقم سعودي يبدأ بـ 05';ok=false}
    if(mode==='reg'&&!/^\S+@\S+\.\S+$/.test(f.email.value)){er[2].textContent='بريد غير صحيح';ok=false}
    if(!ok)return;
    const users=store.get('users',{});
    if(mode==='login'&&!users[phone])return er[0].textContent='لا يوجد حساب بهذا الرقم، أنشئ حساباً';
    if(mode==='reg')users[phone]={name:f.name.value.trim(),phone,email:f.email.value.trim()};
    store.set('users',users);
    open(`<h2>رمز التحقق</h2><p class="muted">أرسلنا رمزاً إلى ${phone} (للتجربة: <b>123456</b>)</p><input id="otp" dir="ltr" inputmode="numeric" maxlength="6" style="font-size:2rem;text-align:center;letter-spacing:.6em;margin-top:1rem"><div class="row"><span></span><button class="btn" id="vf">تحقق</button></div>`);
    $('#vf').onclick=async()=>{if($('#otp').value!=='123456')return toast('الرمز غير صحيح');await wait(600);store.set('user',users[phone]);syncAcc();toast('أهلاً '+users[phone].name.split(' ')[0]);dashboard()}};
}
function syncAcc(){const u=store.get('user',null);$('#accountBtn').textContent=u?u.name.split(' ')[0]:'دخول'}
$('#accountBtn').onclick=()=>store.get('user',null)?dashboard():auth();
function dashboard(){
  const u=store.get('user',null);if(!u)return auth();
  const h=new Date().getHours(),greet=h<12?'صباح الخير':'مساء الخير';
  const ap=store.get('appts',[]).sort((a,b)=>a.at.localeCompare(b.at)),now=new Date().toISOString();
  const up=ap.filter(a=>a.at>=now),past=ap.filter(a=>a.at<now);
  const moods=store.get('moods',[]);
  open(`<p class="eyebrow">لوحتي</p><h2>${greet} يا ${u.name.split(' ')[0]} 🌿</h2>
  <h3>مواعيدي القادمة</h3>${up.length?up.map(a=>`<div class="appt"><div><b>${a.svc}</b><br><small class="tag">${a.doc} · ${fmt(new Date(a.at))} · ${new Date(a.at).toTimeString().slice(0,5)}</small></div><div>${a.type!=='in'?`<button class="chip" data-join>دخول الجلسة</button>`:''}<button class="chip" data-cancel="${a.no}">إلغاء</button></div></div>`).join(''):'<p class="muted">لا توجد مواعيد قادمة.</p>'}
  ${past.length?`<h3>مواعيد سابقة</h3>${past.map(a=>`<div class="appt"><small>${a.svc} · ${a.doc}</small></div>`).join('')}`:''}
  <h3 style="margin-top:1.2rem">مزاجي اليوم</h3><div class="times">${['😔','😕','😐','🙂','😊'].map((m,i)=>`<button class="chip" data-m="${i}">${m}</button>`).join('')}</div>
  <div style="display:flex;align-items:flex-end;gap:4px;height:60px;margin-top:.8rem">${moods.slice(-30).map(v=>`<i style="flex:1;max-width:14px;height:${(v+1)*20}%;background:var(--sage-l);border-radius:4px"></i>`).join('')||'<small class="muted">سجّل مزاجك يومياً لترى تقدمك.</small>'}</div>
  ${store.get('results',[]).length?`<h3 style="margin-top:1rem">نتائج التقييم</h3>${store.get('results',[]).map(r=>`<div class="appt"><small>${r}</small></div>`).join('')}`:''}
  <div class="row"><button class="btn ghost" id="lo">تسجيل الخروج</button><button class="btn" data-book>حجز جديد</button></div>`);
  $$('[data-cancel]').forEach(b=>b.onclick=()=>{if(!confirm('هل تريد إلغاء هذا الموعد؟'))return;store.set('appts',store.get('appts',[]).filter(a=>a.no!==b.dataset.cancel));toast('تم إلغاء الموعد');dashboard()});
  $$('[data-join]').forEach(b=>b.onclick=()=>toast('غرفة الجلسة تفتح قبل الموعد بـ 10 دقائق (تجريبي)'));
  $$('[data-m]').forEach(b=>b.onclick=()=>{store.set('moods',[...moods,+b.dataset.m]);toast('سجّلنا مزاجك 💚');dashboard()});
  $('#lo').onclick=()=>{localStorage.removeItem('oia_user');syncAcc();modal.close();toast('إلى اللقاء')};
}
syncAcc();

/* ===== Assessments ===== */
function assessment(type){
  const Q=type==='phq9'?PHQ:GAD,ans=[];let i=0;
  const draw=()=>{open(`<p class="eyebrow">${type==='phq9'?'PHQ-9':'GAD-7'} · خلال الأسبوعين الماضيين، كم مرة انزعجت من:</p><div class="progress"><i style="width:${i/Q.length*100}%"></i></div><h3 style="font-weight:400;min-height:4em">${Q[i]}</h3><div class="opts">${ANS.map((a,k)=>`<button class="opt" data-a="${k}">${a}</button>`).join('')}</div>`);
    $$('[data-a]').forEach(b=>b.onclick=()=>{ans.push(+b.dataset.a);if(type==='phq9'&&i===8&&+b.dataset.a>0)return crisis(()=>result());++i<Q.length?draw():result()})};
  const result=()=>{const s=ans.reduce((a,b)=>a+b,0);
    const lv=type==='phq9'?(s<5?'ضئيل':s<10?'خفيف':s<15?'متوسط':s<20?'متوسط إلى شديد':'شديد'):(s<5?'ضئيل':s<10?'خفيف':s<15?'متوسط':'شديد');
    store.set('results',[...store.get('results',[]),`${type.toUpperCase()}: ${s} (${lv}) · ${new Date().toLocaleDateString('ar-SA-u-ca-gregory')}`]);
    open(`<p class="eyebrow">نتيجتك</p><h2>${s} <small class="muted">/ ${Q.length*3}</small></h2><p>مستوى الأعراض: <b>${lv}</b></p><p class="muted" style="margin:1rem 0">${s<5?'نتيجتك مطمئنة. استمر في الاهتمام بنفسك.':s<10?'لديك بعض الأعراض. الحديث مع مختص قد يساعدك على فهمها مبكراً.':'ننصحك بالتحدث مع مختص. هذه الأعراض قابلة للعلاج، ولست وحدك.'}</p><p class="tag">⚠️ هذه أداة فحص أولية وليست تشخيصاً طبياً.</p><div class="row"><span></span><button class="btn" data-book data-svcid="${type==='phq9'?'dep':'anx'}">احجز جلسة تقييم</button></div>`)};
  draw();
}
function crisis(after){
  open(`<h2>شكراً لصدقك معنا 💚</h2><p>ما تشعر به مهم، وتستحق دعماً فورياً. إن كنت تفكر في إيذاء نفسك أو في خطر الآن، تواصل حالاً:</p><div class="opts" style="margin:1rem 0"><a class="opt" href="tel:911">🚨 <b>911</b> الطوارئ الموحد</a><a class="opt" href="tel:937">📞 <b>937</b> وزارة الصحة</a></div><p class="muted">ويمكنك أيضاً حجز جلسة عاجلة معنا.</p><div class="row"><button class="btn ghost" id="cont">متابعة التقييم</button><button class="btn" data-book>احجز جلسة</button></div>`);
  $('#cont').onclick=after;
}
$('#sos').onclick=()=>crisis(()=>modal.close());

/* ===== Orb: تمرين التنفس ===== */
const orb=$('#orb'),orbT=$('#orbText');let holdT,running=false;
async function breathe(){if(running)return;running=true;orb.classList.add('guided');
  for(let c=0;c<3;c++){for(const[t,s,ms]of[['شهيق…',1.12,4000],['احبس…',1.12,3000],['زفير…',.85,5000]]){orbT.textContent=t;orb.style.transitionDuration=ms+'ms';orb.style.transform=`scale(${s})`;navigator.vibrate?.(40);await wait(ms)}}
  orbT.innerHTML='أحسنت 🌿<br>كيف تشعر الآن؟';orb.style.transform='';await wait(2500);orb.classList.remove('guided');orbT.innerHTML='اضغط مطوّلاً<br>وتنفّس معنا';running=false}
orb.addEventListener('pointerdown',()=>{holdT=setTimeout(breathe,450)});
['pointerup','pointerleave'].forEach(ev=>orb.addEventListener(ev,()=>clearTimeout(holdT)));
orb.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();breathe()}});

/* ===== Scroll effects ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
  if(e.target.dataset.count){const n=+e.target.dataset.count,t0=performance.now();const f=t=>{const p=Math.min((t-t0)/1800,1);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('ar-SA');p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
  io.unobserve(e.target)}),{threshold:.2});
$$('.reveal,[data-count]').forEach(el=>io.observe(el));
let lastY=0;const nav=$('#nav'),fog=$('#journey'),fbg=$('#fogBg'),fs=$$('.fstep');
addEventListener('scroll',()=>{const y=scrollY;nav.classList.toggle('scrolled',y>40);nav.classList.toggle('hide',y>lastY&&y>400);lastY=y;
  const r=fog.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(r.height-innerHeight),0),1);
  fbg.style.filter=`blur(${40-p*40}px)`;fs.forEach((s,i)=>s.classList.toggle('on',p>=i/3-.05))},{passive:true});
/* magnetic */
$$('.magnetic').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
/* theme / motion / menu */
if(store.get('dark',new Date().getHours()>=22||new Date().getHours()<5))document.body.classList.add('dark');
$('#themeBtn').onclick=()=>{store.set('dark',document.body.classList.toggle('dark'))};
if(store.get('nomotion',false))document.body.classList.add('no-motion');
$('#motionBtn').onclick=()=>{const v=document.body.classList.toggle('no-motion');store.set('nomotion',v);toast(v?'تم إيقاف الحركة':'تم تشغيل الحركة')};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
/* preloader */
addEventListener('load',()=>{const p=$('#preloader');if(sessionStorage.oiaSeen){p.remove();return}sessionStorage.oiaSeen=1;setTimeout(()=>{p.classList.add('done');setTimeout(()=>p.remove(),1300)},1600)});
