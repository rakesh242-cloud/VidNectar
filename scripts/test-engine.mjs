import assert from 'node:assert/strict';
import vm from 'node:vm';
import worker from '../dist/server/index.js';

const site='https://vidnotes.test';
const request=(body)=>new Request(site+'/api/generate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
const video='https://www.youtube.com/watch?v=KBIq11mNB0I';
const sample={
  title:'A journey through freedom and identity',kind:'music video',
  overview:'The song follows a traveler who embraces uncertainty and reflects on freedom, fate, and the search for a clearer sense of self.',
  sections:[{heading:'The journey',points:[
    'The speaker begins without a fixed destination and accepts the uncertainty of the road.',
    'The recurring refrain presents wandering as a form of freedom rather than a problem.',
    'The lyrics connect continued travel with fate and the search for personal identity.',
    'The journey becomes a way for the speaker to understand himself more clearly.'
  ]}],takeaway:'The song uses travel as a metaphor for freedom and self-discovery.'
};
const noKey=await worker.fetch(request({url:video,style:'quick'}),{});
assert.equal(noKey.status,503);
assert.match((await noKey.json()).error,/Gemini API key/);

const originalFetch=globalThis.fetch;
try{
  let received;
  globalThis.fetch=async (input,init)=>{
    if(String(input).startsWith('https://www.youtube.com/oembed'))return Response.json({title:'A music video about a journey'});
    assert.equal(String(input),'https://generativelanguage.googleapis.com/v1/interactions');
    received=JSON.parse(init.body);
    return Response.json({status:'completed',steps:[{type:'model_output',content:[{type:'text',text:JSON.stringify(sample)}]}]});
  };
  const response=await worker.fetch(request({url:video,style:'quick',focus:'themes'}),{GEMINI_API_KEY:'test-key'});
  assert.equal(response.status,200);
  const result=await response.json();
  assert.equal(result.notes.source,'full video');
  assert.equal(result.notes.sections[0].points.length,4);
  assert.match(received.input[1].text,/story, themes/);
  assert.equal(received.input[0].uri,video);
  assert.equal(received.response_format.mime_type,'application/json');
  const pdf=await worker.fetch(new Request(site+'/api/pdf',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(result.notes)}),{});
  assert.equal(pdf.status,200);
  const bytes=new Uint8Array(await pdf.arrayBuffer());
  assert.ok(bytes.length>1000);
  assert.match(new TextDecoder().decode(bytes),/VIDNECTAR/);
  assert.match(new TextDecoder().decode(bytes),/SOURCE: full video/);
}finally{globalThis.fetch=originalFetch}

try{
  let modelCalls=0;
  globalThis.fetch=async (input,init)=>{
    const target=String(input);
    if(target.startsWith('https://www.youtube.com/oembed'))return Response.json({title:'Sample video'});
    if(target==='https://generativelanguage.googleapis.com/v1/interactions'){
      modelCalls++;
      if(modelCalls===1)return new Response('Video unavailable',{status:403});
      assert.match(JSON.parse(init.body).input[0].text,/caption transcript only/);
      return Response.json({status:'completed',steps:[{type:'model_output',content:[{type:'text',text:JSON.stringify(sample)}]}]});
    }
    if(target==='https://www.youtube.com/youtubei/v1/player')return Response.json({
      playabilityStatus:{status:'OK'},videoDetails:{title:'Sample video'},
      captions:{playerCaptionsTracklistRenderer:{captionTracks:[{languageCode:'en',baseUrl:'https://www.youtube.com/api/timedtext?lang=en'}]}}
    });
    if(target.startsWith('https://www.youtube.com/api/timedtext'))return Response.json({events:[
      {segs:[{utf8:'A traveler sets out without a fixed destination and chooses to follow an uncertain road. '}]},
      {segs:[{utf8:'The repeated chorus emphasizes freedom, movement, and a search for personal identity in the journey.'}]}
    ]});
    throw Error('Unexpected URL '+target);
  };
  const response=await worker.fetch(request({url:video,style:'quick'}),{GEMINI_API_KEY:'test-key'});
  assert.equal(response.status,200);
  assert.equal((await response.json()).notes.source,'captions only');
  assert.equal(modelCalls,2);
}finally{globalThis.fetch=originalFetch}

const page=await (await worker.fetch(new Request(site+'/'),{})).text();
const oldAddress=await worker.fetch(new Request('https://vidnotes.gentlebeetle32.chatgpt.site/'),{});
assert.equal(oldAddress.status,308);
assert.equal(oldAddress.headers.get('location'),'https://vidnectar.gentlebeetle32.chatgpt.site/');
const script=page.split('<script>')[1]?.split('</script>')[0];
assert.ok(script);
new vm.Script(script);
assert.ok(!script.includes(String.fromCharCode(0)));
assert.match(page,/Choose what to focus on/);
assert.match(page,/<title>VidNectar/);
console.log('AI generation route and browser script passed');
