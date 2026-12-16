let focusId='',turns=[],pending=false,sequence=0
function ask(id){focusId=id;turns=[];pending=false;sequence++;jump(5)}
function guide(){
if(!focusId)focusId=chapters[era][1]
let c=by(focusId)
m.innerHTML=`<section class="page chat"><div><small>方孔之间 · AI 导览</small><button class="subject" onclick="read('${focusId}')">${pic(c)}${c.title}</button><button class="minor" onclick="ask(chapters[era][1])">重开对话</button></div><div><h2>想问哪一段钱币往事？</h2><div class="tools">${['它为什么长这样？','七国都用什么钱？','交子能兑换吗？','银锭为什么叫元宝？'].map(q=>`<button onclick="sendQuestion(this.textContent)">${q}</button>`).join('')}</div><div id="log" aria-live="polite"></div><form onsubmit="event.preventDefault();sendQuestion(this.elements.q.value)"><input name="q" aria-label="提问" maxlength="240" placeholder="输入你的货币历史问题" required autocomplete="off"><button class="primary">发送</button></form><span>在线提问会将问题与最近几轮对话发送至 DeepSeek。AI 回答可能有误，可点展品查阅馆藏出处。</span></div></section>`
renderChat()}
function renderChat(){
if(!$('#log'))return
const log=$('#log');log.replaceChildren()
for(let [name,value] of [...turns,...(pending?[['导览','正在查阅展品资料…']]:[])]){
let row=document.createElement('div'),label=document.createElement('strong'),p=document.createElement('p')
label.textContent=name;p.textContent=value;row.append(label,p);log.append(row)}
log.scrollTop=log.scrollHeight
document.querySelectorAll('.chat form button,.chat .tools button').forEach(b=>b.disabled=pending)}
async function sendQuestion(q){
q=q.trim();if(!q||pending)return
const c=by(focusId),a=chapters.find(x=>x[0]===c.period),ticket=++sequence
pending=true;turns.push(['你',q]);$('.chat input').value='';renderChat()
try{
if(location.protocol==='file:')throw Error('离线版仅提供展签。')
const r=await fetch('/api/guide',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:focusId,messages:turns.slice(-5).map(([role,s])=>s.slice(0,role==='你'?240:520))}),signal:AbortSignal.timeout(24000)})
const data=await r.json()
if(!r.ok||!data.reply)throw Error(data.error||'服务暂时不可用。')
if(ticket===sequence)turns.push(['DeepSeek · AI 导览',data.reply])
}catch(err){
let fallback=/七国|战国/.test(q)?'齐燕流行刀币，韩赵魏多见布币，秦国有半两，楚国则有铜贝和金版。请到主题探访中逐国查看。':/交子/.test(q)?chapters[4][5].split('|')[1]:/银锭|元宝/.test(q)?by('元-展6').detail:note(c)
if(ticket===sequence)turns.push(['展签摘录 · 非 AI 回答',(err.message?.startsWith('导览')||err.message?.startsWith('离线')?err.message:'在线导览暂时不可用。')+'\n'+fallback])
}finally{if(ticket===sequence){pending=false;renderChat()}}}