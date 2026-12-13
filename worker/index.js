const localPdfScript = '__VIDNOTES_PDF_BUNDLE__';
const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="VidNectar turns YouTube videos into clear English notes. Choose quick or complete summaries, focus on what matters, and download a well-structured PDF."><meta name="robots" content="index, follow"><meta name="google-site-verification" content="YPrxu54ymYxSxZ-c71P4igdweKZiUcZ28sqOt9ZIoM4"><link rel="canonical" href="https://vidnectar.gentlebeetle32.chatgpt.site/"><meta property="og:type" content="website"><meta property="og:title" content="VidNectar — YouTube Video Notes and PDF Summaries"><meta property="og:description" content="Turn YouTube videos into clear English notes and downloadable PDFs."><meta property="og:url" content="https://vidnectar.gentlebeetle32.chatgpt.site/"><title>VidNectar — YouTube Video Notes and PDF Summaries</title>
<style>
:root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#18253d;background:#f6f7fb}*{box-sizing:border-box}body{margin:0}button,input,textarea{font:inherit}button{cursor:pointer}.shell{max-width:1120px;margin:auto;padding:0 24px}header{background:white;border-bottom:1px solid #e8ebf1}.bar{height:76px;display:flex;align-items:center;justify-content:space-between}.brand{font-size:22px;font-weight:800;letter-spacing:-.7px;display:flex;align-items:center;gap:10px}.logo{background:#6858eb;border-radius:10px;width:35px;height:35px;display:grid;place-items:center;color:white;font-size:18px}.tagline{color:#8490a4;font-size:14px}.hero{text-align:center;padding:76px 0 45px}.badge{display:inline-block;padding:9px 15px;border-radius:99px;background:#eeecff;border:1px solid #dedaff;color:#6150d9;font-weight:700;font-size:13px}.hero h1{font-size:clamp(40px,5.7vw,66px);line-height:1.08;letter-spacing:-2.7px;margin:22px auto 16px;max-width:800px}.hero h1 span{color:#6858eb}.hero p{font-size:18px;line-height:1.6;color:#6e7b91;max-width:590px;margin:auto}.grid{display:grid;grid-template-columns:1.1fr .9fr;gap:22px;align-items:start;padding:20px 0 70px}.card{background:white;border:1px solid #e7ebf2;border-radius:21px;box-shadow:0 16px 44px #1d2e4c0d}.form{padding:30px}.card h2{font-size:22px;letter-spacing:-.5px;margin:0 0 5px}.muted{color:#8995a8;font-size:14px;margin:0 0 24px}.step{font-weight:750;font-size:15px;margin:25px 0 12px}.num{display:inline-grid;place-items:center;background:#efedff;color:#5b4bd5;width:25px;height:25px;border-radius:8px;font-size:13px;margin-right:8px}input,textarea{width:100%;outline:none;border:1.5px solid #dce2ec;border-radius:12px;color:#22324b;background:white}input{height:58px;padding:0 16px}textarea{min-height:116px;resize:vertical;padding:14px}input:focus,textarea:focus{border-color:#6858eb;box-shadow:0 0 0 4px #eeecff}input::placeholder,textarea::placeholder{color:#a6afbe}.hint{color:#929daf;font-size:13px;margin:9px 0}.choices{display:grid;grid-template-columns:1fr 1fr;gap:12px}.choice{text-align:left;border:1.5px solid #dce2ec;border-radius:12px;background:white;padding:16px;min-height:113px}.choice:hover{border-color:#a79bf4}.choice.active{border-color:#6858eb;background:#f7f6ff;box-shadow:0 0 0 3px #f0eeff}.choice b{display:block;font-size:16px;margin:9px 0 3px}.choice small{color:#7b879a;font-size:13px}.choice .icon{font-size:22px;color:#6858eb}details{margin-top:24px}summary{font-size:14px;color:#6656dd;font-weight:700;cursor:pointer}details p{font-size:13px;color:#8793a5;line-height:1.5}.primary{width:100%;border:0;border-radius:12px;background:#6858eb;color:white;font-weight:750;font-size:16px;min-height:56px;margin-top:26px;box-shadow:0 8px 18px #6858eb30}.primary:hover{background:#5948db}.primary:disabled{opacity:.6;cursor:wait}.fine{text-align:center;color:#a1aaba;font-size:12px;margin:13px 0 0}.status{display:none;font-size:14px;line-height:1.5;border-radius:10px;margin-top:16px;padding:12px}.status.show{display:block}.status.error{background:#fff0ee;color:#a74238}.status.info{background:#edf1ff;color:#4e57a7}.preview{overflow:hidden}.preview-head{padding:27px;border-bottom:1px solid #eceff4;display:flex;justify-content:space-between;gap:10px}.preview-head h2{margin:0 0 5px}.preview-head p{font-size:13px;color:#929daf;margin:0}.pill{background:#effaf3;color:#279b5c;border-radius:99px;font-weight:700;font-size:12px;padding:8px 10px;height:fit-content;white-space:nowrap}.paper{margin:26px;padding:29px;min-height:365px;border:1px solid #e5e9ef;box-shadow:0 10px 27px #1a2b4c18;border-radius:4px}.paper .label{font-size:10px;color:#6858eb;font-weight:800;letter-spacing:2px;text-transform:uppercase}.paper h3{font-size:22px;letter-spacing:-.6px;line-height:1.25;margin:16px 0 7px}.paper .source{font-size:12px;color:#9ba6b5;overflow-wrap:anywhere}.paper hr{border:0;border-top:1px solid #e9ecf2;margin:23px 0}.paper h4{font-size:13px;color:#2d3b55;margin:20px 0 8px}.paper p,.paper li{font-size:13px;line-height:1.7;color:#69778e}.paper ul{padding-left:18px}.paper li{margin:7px 0}.skeleton{height:9px;border-radius:4px;background:#e9edf4;margin:12px 0}.w80{width:80%}.w55{width:55%}.w68{width:68%}.preview-foot{padding:0 26px 26px}.download{width:100%;height:48px;border:1.5px solid #dce1eb;border-radius:10px;background:white;color:#5c4cdb;font-weight:750}.download:disabled{color:#aeb6c4;cursor:not-allowed}.download:not(:disabled):hover{background:#f5f3ff}.features{display:flex;justify-content:center;gap:30px;flex-wrap:wrap;color:#8792a5;font-size:14px;padding-bottom:60px}.features b{color:#6858eb;margin-right:7px}footer{text-align:center;color:#a0aabc;font-size:13px;padding:24px;border-top:1px solid #e8ebf2}@media(max-width:780px){.grid{grid-template-columns:1fr}.hero{padding-top:55px}.tagline{display:none}}@media(max-width:500px){.shell{padding:0 16px}.form{padding:22px}.paper{margin:18px;padding:22px}.preview-head{padding:22px}.choice{padding:12px}.hero p{font-size:16px}}
/* VidNectar: dark red and black theme */
:root{color:#f8eef0;background:#08090c}body{min-height:100vh;background:radial-gradient(ellipse 900px 620px at 50% 0%,#9b1528 0%,#510d19 42%,#111014 78%,#08090c 100%)}
header{background:#090a0de8;border-bottom:1px solid #61212c}.brand{color:#fff}.logo{background:linear-gradient(135deg,#fa3d53,#ae0e29);box-shadow:0 7px 22px #e924484d}.tagline{color:#d7aeb6}
.badge{background:#360d18;border-color:#a43a4b;color:#ffd5db}.hero h1{color:#fff;text-shadow:0 8px 35px #1c020a66}.hero h1 span{color:#ff6577}.hero p{color:#f3ccd3}
.card{background:#111217;border-color:#57303a;box-shadow:0 24px 55px #08020873}.card h2,.step{color:#fff}.muted,.hint,details p,.fine,.preview-head p{color:#c5aab0}.num{background:#51121f;color:#ffd9df}
input,textarea,#focus{background:#1c1d23!important;color:#fff!important;border-color:#6f3b47!important}input::placeholder,textarea::placeholder{color:#b59aa2}input:focus,textarea:focus,#focus:focus{border-color:#ff536b!important;box-shadow:0 0 0 4px #d5274438!important;outline:none}
.choice{background:#1b1c22;border-color:#6f3b47;color:#f8eef0}.choice:hover{border-color:#ff6b7e}.choice.active{background:#38121c;border-color:#ff536b;box-shadow:0 0 0 3px #d5274436}.choice small{color:#cbb0b7}.choice .icon,summary{color:#ff7081}
.primary{background:linear-gradient(135deg,#f43952,#b50f2d);box-shadow:0 12px 28px #da173b59}.primary:hover{background:linear-gradient(135deg,#ff536a,#c91837)}.primary:focus-visible,.choice:focus-visible,.download:focus-visible{outline:3px solid #ff9aa8;outline-offset:3px}
.status.error{background:#4d141e;color:#ffd5da}.status.info{background:#18362d;color:#c5ffdf}.preview-head{border-bottom-color:#57303a}.pill{background:#1d4434;color:#aaf0c5}
.paper{background:#fffdfd;border-color:#ece2e4;box-shadow:0 14px 35px #0007;color:#1f2530}.paper .label{color:#bb1935}.paper h3{color:#1a2434}.paper h4{color:#28364e}.paper p,.paper li{color:#56647a}.paper .source{color:#758297}
.download{background:#211a20;border-color:#8d4251;color:#ffb3bf}.download:not(:disabled):hover{background:#3a1822}.download:disabled{color:#ae8e96}.features{color:#e3bec6}.features b{color:#ff7081}footer{color:#bfa0a7;border-top-color:#58303a}
@page{margin:20mm}@media print{header,.hero,.form,.preview-head,.preview-foot,.features,footer{display:none!important}body{background:white}.shell,.grid,.preview,.paper{display:block!important;max-width:none;padding:0;margin:0;border:0;box-shadow:none}.preview,.paper{background:white!important;color:#111}.paper{min-height:0}.paper p,.paper li{font-size:12pt;color:#111}.paper h3{font-size:20pt}.paper h4{font-size:13pt}} </style></head><body>
<header><div class="shell bar"><div class="brand"><span class="logo">▶</span>VidNectar</div><div class="tagline">Your videos, distilled.</div></div></header>
<main class="shell"><section class="hero"><div class="badge">✦ Turn watching into learning</div><h1>Every video has a <span>takeaway.</span><br>Find yours.</h1><p>Paste a YouTube link, choose your depth, and get clear, beautifully structured notes ready to save as a PDF.</p></section>
<section class="grid"><form class="card form" id="note-form"><h2>Create your notes</h2><p class="muted">A few clicks from video to clarity.</p><div class="step"><span class="num">1</span>Paste your video link</div><input id="url" type="url" required placeholder="https://www.youtube.com/watch?v=..." aria-label="YouTube video link"><p class="hint">For videos without accessible captions, paste a transcript below.</p><div class="step"><span class="num">2</span>Choose your note style</div><div class="choices" role="group" aria-label="Note style"><button type="button" class="choice active" data-style="quick" aria-pressed="true"><span class="icon">⚡</span><b>Quick notes</b><small>The essentials, in a few minutes.</small></button><button type="button" class="choice" data-style="complete" aria-pressed="false"><span class="icon">▤</span><b>Complete notes</b><small>Detailed sections and key ideas.</small></button></div><details id="fallback"><summary>Have the transcript? Paste it here</summary><p>Useful when a video's captions aren't available to VidNectar.</p><textarea id="transcript" placeholder="Paste the video transcript here..."></textarea></details><div id="status" class="status" role="status" aria-live="polite"></div><button class="primary" id="generate" type="submit">Generate my notes ✦</button><p class="fine">No sign in. Just better notes.</p></form>
<aside class="card preview"><div class="preview-head"><div><h2>Your preview</h2><p>A little look at what you'll get</p></div><span class="pill" id="pill">Ready when you are</span></div><div class="paper" id="paper"><span class="label">VIDNECTAR / QUICK NOTES</span><h3>Great ideas, beautifully organized.</h3><div class="source">Your video title will appear here</div><hr><h4>Overview</h4><div class="skeleton"></div><div class="skeleton w80"></div><div class="skeleton w68"></div><div class="skeleton w55"></div><h4>Key takeaways</h4><div class="skeleton w80"></div><div class="skeleton w68"></div><div class="skeleton w55"></div><h4>Worth remembering</h4><div class="skeleton w68"></div></div><div class="preview-foot"><button class="download" id="download" type="button" disabled>Download PDF</button><div id="pdf-panel" style="display:none;margin-top:16px"><a id="pdf-link" class="download" style="display:grid;place-items:center;text-decoration:none" href="#">Save generated PDF</a></div></div></aside></section>
<div class="features"><span><b>◇</b>Clean, readable PDFs</span><span><b>✦</b>Two note depths</span><span><b>♧</b>No account needed</span></div></main><footer>Made for curious minds. © VidNectar</footer>
<script src="/jspdf.js"></script><script>
const form=document.getElementById('note-form'),url=document.getElementById('url'),transcript=document.getElementById('transcript'),status=document.getElementById('status'),generate=document.getElementById('generate'),download=document.getElementById('download'),paper=document.getElementById('paper'),pill=document.getElementById('pill');let style='quick',notes=null,pdfUrl=null;
const focusField=document.createElement('div');focusField.innerHTML='<label for="focus" class="step" style="display:block">3 Choose what to focus on</label><select id="focus" style="width:100%;height:54px;padding:0 14px;border:1.5px solid #dce2ec;border-radius:12px;color:#22324b;background:white"><option value="balanced">Balanced summary</option><option value="concepts">Concepts and explanations</option><option value="practical">Practical steps</option><option value="revision">Study and revision</option><option value="themes">Story and themes</option></select>';document.getElementById('fallback').before(focusField);const focus=document.getElementById('focus');
function englishOnly(s){return !Array.from(s).some(ch=>{const c=ch.codePointAt(0);return (c>=0x0300&&c<=0x1fff)||c>=0x2c00})}
function checkEnglish(n){if(!englishOnly([n.title,n.overview,n.takeaway,...n.sections.flatMap(s=>[s.heading,...s.points])].join(' ')))throw Error('Accurate English notes for this video need an AI note service configured.');return n}
function showPdf(blob,n){if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(blob);const link=document.getElementById('pdf-link');link.href=pdfUrl;link.download='VidNectar-'+n.title.replace(/[^a-z0-9]+/gi,'-').slice(0,45)+'.pdf';document.getElementById('pdf-panel').style.display='block';link.click();message('PDF created. Use “Save generated PDF” if the download did not start.','info')}
document.querySelectorAll('.choice').forEach(button=>button.addEventListener('click',()=>{style=button.dataset.style;document.querySelectorAll('.choice').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button));});}));
function message(text,type){status.textContent=text;status.className='status show '+type}
function el(tag,text,cls){let n=document.createElement(tag);n.textContent=text||'';if(cls)n.className=cls;return n}
function render(n){paper.replaceChildren(el('span','VIDNECTAR / '+(n.style==='quick'?'QUICK NOTES':'COMPLETE NOTES'),'label'),el('h3',n.title),el('div',n.url,'source'),el('div','Analyzed from: '+(n.source||'video'),'source'),el('hr'),el('h4','Overview'),el('p',n.overview));n.sections.forEach(section=>{paper.append(el('h4',section.heading));let list=el('ul','');section.points.forEach(point=>list.append(el('li',point)));paper.append(list)});if(n.takeaway)paper.append(el('h4','Worth remembering'),el('p',n.takeaway));pill.textContent='PDF ready';download.textContent=!englishOnly(JSON.stringify(n))?'Save as PDF':'Download PDF'}
form.addEventListener('submit',async event=>{event.preventDefault();status.className='status';document.getElementById('pdf-panel').style.display='none';if(pdfUrl){URL.revokeObjectURL(pdfUrl);pdfUrl=null}notes=null;download.disabled=true;generate.disabled=true;generate.textContent='Analyzing the video…';pill.textContent='Working on it';try{let response=await fetch('/api/generate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:url.value,transcript:transcript.value,style,focus:focus.value})});let data=await response.json();if(!response.ok)throw Error(data.error||'Could not create notes.');notes=checkEnglish(data.notes);render(notes);message(data.message||'Your English notes are ready.','info');download.disabled=false}catch(error){pill.textContent='Ready when you are';message(error.message,'error');if(/transcript|caption/i.test(error.message))document.getElementById('fallback').open=true}finally{generate.disabled=false;generate.textContent='Generate my notes ✦'}});
async function saveUnicodePdf(n){
  if(!window.jspdf||!window.jspdf.jsPDF)throw Error('PDF library could not load. Please retry.');
  await document.fonts.ready;
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true});
  const width=1240,height=1754;
  let canvas,ctx,y,pageCount=0;
  function startPage(){canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,width,height);y=110;ctx.fillStyle='#6657ee';ctx.font='bold 29px Arial,sans-serif';ctx.fillText('VIDNECTAR  /  '+(n.style==='quick'?'QUICK NOTES':'COMPLETE NOTES'),110,y);y+=42;ctx.fillStyle='#e7e8f1';ctx.fillRect(110,y,width-220,2);y+=45}
  function finishPage(){ctx.fillStyle='#8490a4';ctx.font='23px Arial,sans-serif';ctx.fillText('VidNectar',110,height-80);ctx.fillText(String(pageCount+1),width-125,height-80);if(pageCount)doc.addPage();doc.addImage(canvas.toDataURL('image/jpeg',0.94),'JPEG',0,0,210,297);pageCount++}
  function wrapped(text,size,weight,color,indent=0){const words=String(text||'').trim().split(' ');let line='';const maxWidth=width-220-indent;function draw(s){if(y+size*1.5>height-140){finishPage();startPage()}ctx.font=weight+' '+size+'px "Nirmala UI","Noto Sans Devanagari",Arial,sans-serif';ctx.fillStyle=color;ctx.fillText(s,110+indent,y);y+=Math.round(size*1.55)}for(const word of words){ctx.font=weight+' '+size+'px "Nirmala UI","Noto Sans Devanagari",Arial,sans-serif';const next=line?line+' '+word:word;if(ctx.measureText(next).width>maxWidth&&line){draw(line);line=word}else line=next}if(line)draw(line)}
  startPage();wrapped(n.title,44,'bold','#17243a');y+=5;wrapped(n.url,23,'normal','#8a95a8');y+=42;wrapped('OVERVIEW',30,'bold','#6657ee');y+=13;wrapped(n.overview,30,'normal','#29364e');y+=38;
  n.sections.forEach(section=>{if(y>height-310){finishPage();startPage()}wrapped(section.heading.toUpperCase(),30,'bold','#6657ee');y+=15;section.points.forEach(point=>{wrapped('- '+point,29,'normal','#29364e',8);y+=13});y+=28});
  if(n.takeaway){wrapped('WORTH REMEMBERING',30,'bold','#6657ee');y+=13;wrapped(n.takeaway,30,'normal','#29364e')}
  finishPage();
  const blob=doc.output('blob');if(blob.size<5000)throw Error('PDF rendering failed. Please try again.');
  showPdf(blob,n);
}
download.addEventListener('click',async()=>{if(!notes)return;download.disabled=true;download.textContent='Preparing PDF…';try{if(!englishOnly(JSON.stringify(notes))){await saveUnicodePdf(notes)}else{let response=await fetch('/api/pdf',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(notes)});if(!response.ok)throw Error('Could not create PDF.');showPdf(await response.blob(),notes)}}catch(error){message(error.message||'Could not create the PDF.','error')}finally{download.disabled=false;download.textContent=!englishOnly(JSON.stringify(notes))?'Save as PDF':'Download PDF'}});
</script></body></html>`;

const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
function videoId(value){try{const u=new URL(value),host=u.hostname.toLowerCase().replace(/^www\./,'');let id='';if(host==='youtu.be')id=u.pathname.slice(1).split('/')[0];else if(['youtube.com','m.youtube.com','music.youtube.com','youtube-nocookie.com'].includes(host)){if(u.pathname==='/watch')id=u.searchParams.get('v')||'';else id=(u.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)/)||[])[1]||''}return /^[\w-]{11}$/.test(id)?id:null}catch{return null}}
function clean(s,max=600){return String(s||'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,max)}
function htmlDecode(s){return s.replace(/&(?:amp|lt|gt|quot|#39|#x27|nbsp);|&#(\d+);|&#x([0-9a-f]+);/gi,(m,d,h)=>d?String.fromCodePoint(+d):h?String.fromCodePoint(parseInt(h,16)):({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'",'&#x27;':"'",'&nbsp;':' '}[m.toLowerCase()]||m))}
function embeddedJson(html,marker){let at=html.indexOf(marker);if(at<0)return null;let start=html.indexOf('{',at+marker.length),depth=0,quoted=false,escaped=false;if(start<0)return null;for(let i=start;i<html.length;i++){let c=html[i];if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false}else if(c==='"')quoted=true;else if(c==='{')depth++;else if(c==='}'&&!--depth){try{return JSON.parse(html.slice(start,i+1))}catch{return null}}}return null}
const mobileClient={clientName:'ANDROID',clientVersion:'20.10.38',androidSdkVersion:30,hl:'en',gl:'US'};
async function getTranscript(id){
  try{
    const agent='com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip';
    const response=await fetch('https://www.youtube.com/youtubei/v1/player',{method:'POST',headers:{'content-type':'application/json','user-agent':agent},body:JSON.stringify({videoId:id,context:{client:mobileClient}})});
    if(!response.ok)throw Error('YouTube could not be reached.');
    const player=await response.json();
    if(player.playabilityStatus?.status!=='OK')throw Error('This video is not publicly playable.');
    const tracks=player.captions?.playerCaptionsTracklistRenderer?.captionTracks||[];
    const track=tracks.find(t=>t.languageCode?.startsWith('en')&&t.kind!=='asr')||tracks.find(t=>t.languageCode?.startsWith('en'))||tracks[0];
    if(!track?.baseUrl)throw Error('No accessible captions were found.');
    const captionUrl=new URL(track.baseUrl);
    captionUrl.searchParams.set('fmt','json3');
    const candidates=[];
    if(!track.languageCode?.startsWith('en')&&track.isTranslatable){const translated=new URL(captionUrl);translated.searchParams.set('tlang','en');candidates.push(translated);}
    candidates.push(captionUrl);
    for(const url of candidates){
      const captions=await fetch(url,{headers:{'user-agent':agent}});
      if(!captions.ok)continue;
      const body=await captions.text();
      let parts=[];
      if(body.trim().startsWith('{')){try{const data=JSON.parse(body);parts=(data.events||[]).flatMap(e=>e.segs||[]).map(s=>s.utf8||'');}catch{}}
      else parts=[...body.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m=>htmlDecode(m[1]));
      const transcript=clean(parts.join(' ').replace(/\s+/g,' '),120000);
      if(transcript.length>=100)return {transcript,title:clean(player.videoDetails?.title||'YouTube video',200),language:url.searchParams.has('tlang')?'en':track.languageCode};
    }
    throw Error('Caption text could not be loaded.');
  }catch(error){throw Error((error.message==='fetch failed'?'YouTube could not be reached.':error.message)+' Paste the transcript below to continue.')}
}
function pdfEscape(s){return String(s).replace(/[“”]/g,'"').replace(/’/g,"'").replace(/[—–]/g,'-').normalize('NFKD').replace(/[^\x20-\x7e]/g,'?').replace(/([\\()])/g,'\\$1')}
function wrap(s,max=88){let words=clean(s,3000).split(' '),out=[],line='';for(let word of words){if((line+' '+word).trim().length>max&&line){out.push(line);line=word}else line=(line+' '+word).trim()}if(line)out.push(line);return out}
function makePdf(notes){let pages=[],y=770;function next(){pages.push([]);y=770}function line(s,size=11,bold=false,color='0.19 0.25 0.35'){if(y<58)next();pages.at(-1).push(color+' rg BT /'+(bold?'F2':'F1')+' '+size+' Tf 52 '+y+' Td ('+pdfEscape(s)+') Tj ET');y-=size*1.5}next();line('VIDNECTAR  /  '+(notes.style==='quick'?'QUICK NOTES':'COMPLETE NOTES'),10,true,'0.39 0.34 0.91');y-=13;for(let s of wrap(notes.title,48))line(s,20,true,'0.10 0.15 0.25');y-=4;line(notes.url,9,false,'0.5 0.55 0.63');if(notes.source)line('SOURCE: '+notes.source,9,false,'0.5 0.55 0.63');y-=18;line('OVERVIEW',11,true,'0.39 0.34 0.91');for(let s of wrap(notes.overview))line(s);y-=12;for(let section of notes.sections){line(section.heading.toUpperCase(),11,true,'0.39 0.34 0.91');y-=3;for(let point of section.points){wrap(point,84).forEach((s,i)=>line((i?'    ':'- ')+s));y-=5}y-=8}if(notes.takeaway){line('WORTH REMEMBERING',11,true,'0.39 0.34 0.91');for(let s of wrap(notes.takeaway))line(s)}let objects=[],add=x=>(objects.push(x),objects.length),catalog=add(''),pageList=add(''),normal=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'),bold=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'),kids=[];for(let commands of pages){let stream=commands.join('\n'),content=add('<< /Length '+new TextEncoder().encode(stream).length+' >>\nstream\n'+stream+'\nendstream'),pg=add('<< /Type /Page /Parent '+pageList+' 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 '+normal+' 0 R /F2 '+bold+' 0 R >> >> /Contents '+content+' 0 R >>');kids.push(pg+' 0 R')}objects[catalog-1]='<< /Type /Catalog /Pages '+pageList+' 0 R >>';objects[pageList-1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>';let pdf='%PDF-1.4\n',offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(new TextEncoder().encode(pdf).length);pdf+=(i+1)+' 0 obj\n'+objects[i]+'\nendobj\n'}let xref=new TextEncoder().encode(pdf).length;pdf+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';for(let offset of offsets.slice(1))pdf+=String(offset).padStart(10,'0')+' 00000 n \n';pdf+='trailer\n<< /Size '+(objects.length+1)+' /Root '+catalog+' 0 R >>\nstartxref\n'+xref+'\n%%EOF';return new TextEncoder().encode(pdf)}
const baseWorker={async fetch(request){
  const path=new URL(request.url).pathname;
  if(request.method==='GET'&&path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://vidnectar.gentlebeetle32.chatgpt.site/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8','cache-control':'public, max-age=3600'}});
  if(request.method==='GET'&&path==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://vidnectar.gentlebeetle32.chatgpt.site/</loc></url></urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600'}});
  if(request.method==='GET'&&path==='/')return new Response(page,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
  if(request.method==='POST'&&path==='/api/pdf'){
    try{
      const body=await request.json();
      if(!body||!Array.isArray(body.sections)||!body.title)return json({error:'Invalid notes.'},400);
      const safe={title:clean(body.title,200),url:clean(body.url,200),source:clean(body.source,60),style:body.style==='complete'?'complete':'quick',overview:clean(body.overview,2000),sections:body.sections.slice(0,8).map(s=>({heading:clean(s.heading,100),points:(Array.isArray(s.points)?s.points:[]).slice(0,10).map(p=>clean(p,600))})),takeaway:clean(body.takeaway,500)};
      return new Response(makePdf(safe),{headers:{'content-type':'application/pdf','content-disposition':'attachment; filename="vidnectar.pdf"','cache-control':'no-store'}});
    }catch{return json({error:'Could not create PDF.'},400)}
  }
  return new Response('Not found',{status:404});
}};

const noteSchema={
  type:'object',additionalProperties:false,
  properties:{
    title:{type:'string'},kind:{type:'string'},overview:{type:'string'},
    sections:{type:'array',items:{type:'object',additionalProperties:false,properties:{heading:{type:'string'},points:{type:'array',items:{type:'string'}}},required:['heading','points']}},
    takeaway:{type:'string'}
  },required:['title','kind','overview','sections','takeaway']
};
const focusPrompts={balanced:'Cover the central ideas in the video.',concepts:'Emphasize concepts, definitions, causes, and explanations.',practical:'Emphasize actionable steps, methods, examples, and cautions actually shown.',revision:'Organize the content for studying and recall, with clear explanations.',themes:'Emphasize the story, themes, motivations, and interpretation supported by the video.'};
function notesPrompt(style,focus,source,title){
  return 'Create accurate, well-written English notes for a YouTube video. Analyze the '+source+' carefully. '+
    'First identify whether it is a lecture, tutorial, interview, news report, music video, or something else. Adapt the notes to that type: explain concepts and examples for educational videos, steps and reasoning for tutorials, claims and context for interviews, and meaning and themes for songs. '+
    'Do not copy caption fragments, repeat lyrics, invent facts, or turn a song into generic life advice. Explain the context and why each key idea matters. Translate non-English speech or lyrics into natural English, preserving meaning rather than translating word for word. '+
    'Use only information present in the source. If a claim is uncertain, omit it. Do not claim to have seen visuals when only captions are supplied. '+
    'Focus: '+(focusPrompts[focus]||focusPrompts.balanced)+' '+
    (style==='quick'?'Produce a concise overview and one section with 4 to 6 distinct, explanatory points.':'Produce a substantive overview and 3 to 6 topical sections with 2 to 5 distinct, explanatory points each. Cover the whole source, not just its beginning.')+
    ' End with one specific takeaway. The title should describe this video, not just say YouTube video. Return the requested JSON only. Source title: '+title;
}
function modelOutput(data){return data.output_text||data.interaction?.output_text||(data.steps||[]).filter(s=>s.type==='model_output').flatMap(s=>s.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('')}
async function geminiStructured(input,key,model){
  const response=await fetch('https://generativelanguage.googleapis.com/v1/interactions',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify({model:model||'gemini-3.8-flash',input,response_format:{type:'text',mime_type:'application/json',schema:noteSchema},store:false,generation_config:{max_output_tokens:12000}})});
  if(!response.ok){const error=new Error(response.status===429?'AI usage limit reached. Please try again later.':response.status===401?'The AI service key is invalid.':'The AI service could not analyze this source.');error.status=response.status;throw error}
  const data=await response.json();let result;
  try{result=JSON.parse(String(modelOutput(data)).replace(/^```(?:json)?\s*|\s*```$/g,''))}catch{throw Error('The AI service returned notes in an unexpected format. Please try again.')}
  return result;
}
function validateDeepNotes(raw,url,style,source){
  const title=clean(raw.title,200),overview=clean(raw.overview,1800),takeaway=clean(raw.takeaway,500);
  if(!title||overview.length<70||takeaway.length<25||!Array.isArray(raw.sections))throw Error('The AI service returned incomplete notes. Please try again.');
  const seen=new Set(),sections=[];
  for(const item of raw.sections.slice(0,style==='quick'?2:6)){
    const heading=clean(item.heading,100),points=[];
    for(const point of (Array.isArray(item.points)?item.points:[]).slice(0,6)){
      const text=clean(point,600),key=text.toLowerCase().replace(/[^a-z0-9 ]/g,'');
      if(text.length>=35&&!seen.has(key)){seen.add(key);points.push(text)}
    }
    if(heading&&points.length)sections.push({heading,points});
  }
  const total=sections.reduce((sum,s)=>sum+s.points.length,0);
  if(total<(style==='quick'?3:6))throw Error('The AI service returned too few useful points. Please try again.');
  const all=[title,overview,takeaway,...sections.flatMap(s=>[s.heading,...s.points])].join(' ');
  if(/[\u0400-\u1fff\u2c00-\uffff]/.test(all))throw Error('The AI service did not return fully English notes. Please try again.');
  return {title,url,style,overview,sections,takeaway,kind:clean(raw.kind,40),source};
}
async function generateDeepNotes(request,env){
  let body;try{body=await request.json()}catch{return json({error:'Invalid request.'},400)}
  const id=videoId(body.url);if(!id)return json({error:'Enter a valid YouTube video link.'},400);
  if(!env.GEMINI_API_KEY)return json({error:'Contextual video notes need a Gemini API key. The site owner must connect the AI service first.'},503);
  const style=body.style==='complete'?'complete':'quick',focus=Object.hasOwn(focusPrompts,body.focus)?body.focus:'balanced',url='https://www.youtube.com/watch?v='+id;
  const supplied=clean(body.transcript,120000);
  let title='YouTube video',source='full video',raw;
  try{const meta=await fetch('https://www.youtube.com/oembed?url='+encodeURIComponent(url)+'&format=json');if(meta.ok)title=clean((await meta.json()).title,200)||title}catch{}
  if(supplied.length<100){
    try{raw=await geminiStructured([{type:'video',uri:url},{type:'text',text:notesPrompt(style,focus,'full video, including its audio and visuals',title)}],env.GEMINI_API_KEY,env.GEMINI_MODEL)}
    catch(videoError){
      if(videoError.status===429||videoError.status===401)throw videoError;
      const captions=await getTranscript(id);title=captions.title;source='captions only';
      raw=await geminiStructured([{type:'text',text:notesPrompt(style,focus,'caption transcript only',title)+'\n\nTranscript:\n'+captions.transcript}],env.GEMINI_API_KEY,env.GEMINI_MODEL);
    }
  }else{
    source='supplied transcript';
    raw=await geminiStructured([{type:'text',text:notesPrompt(style,focus,'supplied transcript only',title)+'\n\nTranscript:\n'+supplied}],env.GEMINI_API_KEY,env.GEMINI_MODEL);
  }
  const notes=validateDeepNotes(raw,url,style,source);
  return json({notes,message:'English notes based on '+source+' are ready.'});
}
export default {async fetch(request,env,ctx){
  const incoming=new URL(request.url);
  if(request.method==='GET'&&incoming.hostname==='vidnotes.gentlebeetle32.chatgpt.site'&&['/','/robots.txt','/sitemap.xml'].includes(incoming.pathname))return Response.redirect('https://vidnectar.gentlebeetle32.chatgpt.site'+incoming.pathname+incoming.search,308);
  if(request.method==='GET'&&new URL(request.url).pathname==='/jspdf.js')return new Response(localPdfScript,{headers:{'content-type':'application/javascript; charset=utf-8','cache-control':'public, max-age=86400'}});
  if(request.method==='POST'&&new URL(request.url).pathname==='/api/generate'){
    try{return await generateDeepNotes(request,env)}catch(error){return json({error:error.message||'Could not create video notes.'},422)}
  }
  return baseWorker.fetch(request,env,ctx);
}};
