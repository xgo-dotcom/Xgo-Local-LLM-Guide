const fs=require('fs');const vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');const readme=fs.readFileSync(__dirname+'/README.md','utf8');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' got '+JSON.stringify(a));
["Xgo Local LLM Guide","v1000.0","A$20/month","Joel Garland","Honest limits","No cloud","Ask first","moelzy merges","All Rights Reserved","localStorage","step by step","Preview before going live","Export plan .txt","Export plan JSON","quantisation","Q4","Q8","context window","tokens/sec","VRAM","Ollama-style","licence","estimates only","does not download","no model weights","troubleshooting","quiz","prompt"].forEach(p=>ok(html.toLowerCase().includes(p.toLowerCase())||readme.toLowerCase().includes(p.toLowerCase()),'includes '+p));
['LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','README.md','index.html','test.js','icon.webp'].forEach(f=>ok(fs.existsSync(__dirname+'/'+f),'exists '+f));
ok(fs.statSync(__dirname+'/icon.webp').size>1000,'icon non-trivial');
ok(html.includes('<!DOCTYPE html>'),'doctype');ok(html.includes('lang="en-AU"'),'lang en-AU');
ok(html.includes('name="viewport"'),'viewport');ok(html.includes('class="rail"'),'left rail');
ok((html.match(/<section/g)||[]).length>=7,'at least 7 sections');
ok((html.match(/data-go=/g)||[]).length>=7,'rail buttons wired');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'')),'no external links (Stripe/PayPal subscription allowlisted)');
ok(!/<script src=/.test(html),'no external scripts');
ok(!/<link (?![^>]*href="data:)/.test(html),'no external styles (embedded icon favicon allowed)');
ok(!/fetch\(|XMLHttpRequest|WebSocket/.test(html),'no network calls in page');
ok(html.includes('localStorage'),'local storage');ok(html.includes('aria-label'),'aria labels');
ok((html.match(/aria-label/g)||[]).length>=20,'many aria labels');
ok(html.includes('prefers-reduced-motion'),'reduced motion');ok(html.includes('@media(max-width:520px)'),'phone width');
ok(html.includes('font-size:15.5px'),'smaller clearer font 15.5px');ok(html.includes('font-size:15px'),'phone font 15px');
ok(html.includes('line-height:1.55'),'line height 1.55');ok(html.includes('font-weight:500'),'font weight 500');
ok(html.includes('xgo-watermark'),'watermark');ok(html.includes('data:image/webp;base64,'),'embedded icon data URI');
ok((html.match(/data:image\/webp;base64,/g)||[]).length>=2,'icon embedded favicon+watermark');
ok(html.includes('rel="icon"'),'favicon embedded');ok(html.includes('AI-generated illustration'),'AI-generated illustration label');
ok(html.includes('xgo-diagram'),'diagram');ok(html.includes('How it works — picture guide'),'picture guide');
['Check your RAM','Pick a model size','Install a runtime','Chat offline','Honest caption'].forEach(p=>ok(html.includes(p),'diagram step '+p));
ok((html.match(/marker-end/g)||[]).length>=3,'diagram arrows');
// Honest limits, no false claims
ok(/does <em>not<\/em> download|does not download/i.test(html),'states does not download/run models');
ok(html.includes('no model weights'),'no bundled weights stated');
ok(html.includes('estimates only'),'estimates only stated');
ok(/check (the |each )?model/i.test(html)&&html.includes('licence'),'check licences stated');
ok(!/bundled model|includes a model|runs AI for you/i.test(html),'no bundled-model claim');
ok(html.includes('hallucinate'),'hallucination warning');
ok(html.includes('localhost'),'localhost safety note');
ok(html.includes('confirm('),'delete uses confirm');
ok(readme.includes('step by step'),'readme steps');ok(readme.includes('Honest limits'),'readme limits');
ok(readme.includes('Preview before going live'),'readme preview gate');
ok(readme.includes('A$20/month')&&readme.includes('Joel Garland'),'readme price/author');
['checkBtn','sampleBtn','fitBtn','buildPromptBtn','samplePromptBtn','copyPromptBtn','resetCheckBtn','symptomBtn','quizBtn','quizResetBtn','exportTxtBtn','exportJsonBtn','clearBtn'].forEach(id=>{
  ok(html.includes('id="'+id+'"'),'button exists '+id);
  ok(html.includes("$('"+id+"').addEventListener"),'button wired '+id);
});
['ram','vram','device','storage','params','quant','context','pRole','pTask','pFormat','pTone','pLimits','promptOut','checklist','symptom','quizBox'].forEach(id=>ok(html.includes('id="'+id+'"'),'field exists '+id));
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script);ok(true,'inline script parses');
const logic=script.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(logic,ctx);
// quantisation
eq(ctx.quantKey('q4'),'Q4','quantKey lower');eq(ctx.quantKey('8'),'Q8','quantKey digit');
eq(ctx.quantKey('FP16'),'F16','quantKey fp16');eq(ctx.quantKey('junk'),'Q4','quantKey fallback');
eq(ctx.quantKey(null),'Q4','quantKey null');
ok(ctx.bytesPerParam('Q2')<ctx.bytesPerParam('Q4'),'Q2 smaller than Q4');
ok(ctx.bytesPerParam('Q4')<ctx.bytesPerParam('Q8'),'Q4 smaller than Q8');
ok(ctx.bytesPerParam('Q8')<ctx.bytesPerParam('F16'),'Q8 smaller than F16');
eq(ctx.quantInfo('Q4').bits,4,'quantInfo Q4 bits');eq(ctx.quantInfo('Q8').bits,8,'quantInfo Q8 bits');
eq(ctx.modelSizeGB(7,'Q4'),4.2,'7B Q4 size');eq(ctx.modelSizeGB(7,'Q8'),7.7,'7B Q8 size');
eq(ctx.modelSizeGB(0,'Q4'),0,'0B size');ok(ctx.modelSizeGB(70,'Q4')>ctx.modelSizeGB(7,'Q4'),'bigger model bigger size');
// KV cache + total
ok(ctx.kvCacheGB(7,32768)>ctx.kvCacheGB(7,8192),'kv grows with context');
ok(ctx.kvCacheGB(70,8192)>ctx.kvCacheGB(7,8192),'kv grows with params');
eq(ctx.totalNeededGB(7,'Q4',8192),Math.round((4.2+ctx.kvCacheGB(7,8192)+1)*100)/100,'total = model+kv+overhead');
// usable + fit
eq(ctx.usableGB(16,0),10.4,'usable 65% RAM');eq(ctx.usableGB(16,12),12,'usable VRAM wins');
eq(ctx.usableGB(0,0),0,'usable zero');
eq(ctx.fitVerdict(4,10).level,'comfortable','fit comfortable');
eq(ctx.fitVerdict(8,10).level,'fits','fit fits');
eq(ctx.fitVerdict(9.5,10).level,'tight','fit tight');
eq(ctx.fitVerdict(20,10).level,'too-big','fit too big');
eq(ctx.fitVerdict(5,0).level,'unknown','fit unknown no memory');
eq(ctx.fitVerdict(4,10).headroomGB,6,'fit headroom');
// recommendations
eq(ctx.recommendForRAM(16,0).tier,'medium','16GB tier medium');
eq(ctx.recommendForRAM(8,0).tier,'small','8GB tier small');
eq(ctx.recommendForRAM(4,0).tier,'small','4GB boundary small');
eq(ctx.recommendForRAM(2,0).tier,'tiny','2GB tier tiny');
eq(ctx.recommendForRAM(32,0).tier,'workstation','32GB workstation');
eq(ctx.recommendForRAM(64,24).tier,'large','VRAM drives tier');
ok(ctx.recommendForRAM(16,0).recommendedRange.includes('Q4'),'16GB recommends Q4');
ok(ctx.recommendForRAM(32,0).maxParamsQ4>ctx.recommendForRAM(8,0).maxParamsQ4,'more RAM more params');
ok(ctx.recommendForRAM(16,0).maxParamsQ4>ctx.recommendForRAM(16,0).maxParamsQ8,'Q4 fits bigger than Q8');
// speed
ok(ctx.tokensPerSecond(7,'gpu').high>ctx.tokensPerSecond(7,'cpu').high,'gpu faster than cpu');
ok(ctx.tokensPerSecond(3,'cpu').high>ctx.tokensPerSecond(32,'cpu').high,'smaller faster');
ok(ctx.tokensPerSecond(7,'apple').high>ctx.tokensPerSecond(7,'phone').high,'apple faster than phone');
ok(ctx.tokensPerSecond(7,'cpu').low>=1,'speed low at least 1');
ok(ctx.tokensPerSecond(7,'cpu').high>ctx.tokensPerSecond(7,'cpu').low,'speed range ordered');
eq(ctx.tokensPerSecond(7,'bogus').device,'bogus','speed unknown device still returns');
// context + tokens
eq(ctx.contextLabel(2048),'Short chat','context 2k');eq(ctx.contextLabel(8192),'Good default','context 8k');
ok(ctx.contextLabel(131072).includes('heavy'),'context 128k heavy');
eq(ctx.estimateTokens(''),0,'tokens empty');eq(ctx.estimateTokens('abcd'),1,'tokens 4 chars');
eq(ctx.wordCount('hello world'),2,'wordCount');eq(ctx.wordCount(''),0,'wordCount empty');
// prompt builder
const pr=ctx.buildPrompt({role:'a tutor',task:'Explain Q4',format:'bullet points',tone:'friendly',limits:'under 100 words'});
ok(pr.includes('You are a tutor'),'prompt role');ok(pr.includes('Task: Explain Q4'),'prompt task');
ok(pr.includes('bullet points'),'prompt format');ok(pr.includes('under 100 words'),'prompt limits');
ok(pr.includes('say so instead of guessing'),'prompt honesty line');
ok(ctx.buildPrompt({}).includes('helpful assistant'),'prompt defaults');
ok(!ctx.buildPrompt({task:'Hi'}).includes('Limits:'),'prompt no limits line when empty');
ok(ctx.samplePrompt().task.includes('quantisation'),'sample prompt topic');
// checklist
eq(ctx.CHECKLIST.length,9,'checklist 9 items');
eq(ctx.checklistProgress([]).percent,0,'checklist 0%');
eq(ctx.checklistProgress([true,true,true]).done,3,'checklist done count');
eq(ctx.checklistProgress(Array(9).fill(true)).complete,true,'checklist complete');
eq(ctx.checklistProgress(Array(9).fill(true)).percent,100,'checklist 100%');
// troubleshooting
['slow','oom','dumb','cutoff','download','hot'].forEach(s=>ok(ctx.troubleTip(s).length>60,'trouble tip '+s));
ok(ctx.troubleTip('oom').includes('Out of memory'),'oom tip');
ok(ctx.troubleTip('bogus').includes('Start smaller'),'trouble fallback');
// quiz
eq(ctx.QUIZ.length,5,'quiz 5 questions');
ctx.QUIZ.forEach((q,i)=>{ok(q.options.length===3,'quiz options '+i);ok(q.answer>=0&&q.answer<3,'quiz answer in range '+i);ok(q.why.length>10,'quiz why '+i)});
eq(ctx.quizScore(ctx.QUIZ.map(q=>q.answer)).score,5,'quiz perfect score');
eq(ctx.quizScore(ctx.QUIZ.map(q=>(q.answer+1)%3)).score,0,'quiz all wrong');
eq(ctx.quizScore([]).score,0,'quiz empty');
eq(ctx.quizScore(ctx.QUIZ.map(q=>q.answer)).percent,100,'quiz 100%');
eq(ctx.gradeQuiz(100),'Perfect — local LLM ready','grade 100');
ok(ctx.gradeQuiz(0).includes('Keep going'),'grade 0');
// plan
eq(ctx.cleanPlan({ramGB:9999}).ramGB,512,'cleanPlan clamps RAM');
eq(ctx.cleanPlan({device:'bogus'}).device,'cpu','cleanPlan device fallback');
eq(ctx.cleanPlan({quant:'q8'}).quant,'Q8','cleanPlan quant');
eq(ctx.samplePlan().ramGB,16,'sample plan RAM');
const sum=ctx.planSummary(ctx.samplePlan());
eq(sum.fit.level,'comfortable','sample 7B Q4 comfortable on 16GB');
ok(sum.neededGB>sum.modelGB,'needed includes overhead');
ok(ctx.planToText(ctx.samplePlan()).includes('Estimates only'),'plan text honest');
ok(ctx.planToText(ctx.samplePlan()).includes('licence'),'plan text licence');
ok(ctx.planToText({ramGB:8,paramsB:70,quant:'F16'}).includes('Too big'),'huge model plan says too big');
// Generated scale checks
for(let ram of [4,8,16,32,64,128]){const r=ctx.recommendForRAM(ram,0);ok(r.maxParamsQ4>=0,'recommend scale ram '+ram);ok(r.availableGB>0,'available positive '+ram)}
for(let p of [1,3,7,14,32,70]){ok(ctx.modelSizeGB(p,'Q4')<ctx.modelSizeGB(p,'Q8'),'Q4<Q8 at '+p+'B');ok(ctx.totalNeededGB(p,'Q4',8192)>ctx.modelSizeGB(p,'Q4'),'total>model at '+p+'B')}
for(let c of [2048,4096,8192,16384,32768]){ok(ctx.kvCacheGB(7,c)>=0,'kv non-negative '+c)}
for(let i=0;i<10;i++){eq(ctx.wordCount('w '.repeat(i)),i,'wordCount scale '+i)}
console.log('Xgo Local LLM Guide: '+pass+'/'+(pass+fail)+' tests passed');process.exit(fail?1:0);
