const $=s=>document.querySelector(s),m=$('main'),d=$('dialog'),by=id=>COLLECTION.find(c=>c.stem===id),pic=c=>'<img src="'+c.cut+'" alt="'+c.title+'">',names=['历代漫游','钱币图鉴','对照赏析','趣味解谜','主题探访','AI 导览']
let era=0,filter='全部',query='',pair=['明-05','明-06'],step=0
$('nav').innerHTML=names.map((s,i)=>'<button onclick="go('+i+')">'+s+'</button>').join('')
function go(k){document.body.className=k?'':'home';[...$('nav').children].forEach((b,i)=>b.classList.toggle('on',i===k));[home,atlas,compare,play,tours,guide][k]();scrollTo(0,0)}
function home(){
let [p,id,t,time,desc]=chapters[era]
m.innerHTML=`<section class="scene era${era}"><div class="intro"><small>中国货币文化互动展</small><h1>${t}<b>${p}</b></h1><strong>${time}</strong><p>${desc}</p><button class="primary" onclick="read('${id}')">钱币故事</button> <button class="minor" onclick="filter='${p}';query='';go(1)">同期图鉴</button><button class="minor" onclick="explore(${era===0?0:[4,5,6].includes(era)?3:1},${[0,5,5,5,0,2,4,5][era]})">${era===0?'战国七雄':[4,5,6].includes(era)?'纸钞点读':'银锭与元宝'}</button></div>
<button class="hero" aria-label="打开${t}故事" onclick="read('${id}')">${pic(by(id))}</button></section>
<div class="rail">${chapters.map(([p,id,t],i)=>`<button class="${i===era?'on':''}" onclick="era=${i};home()">${p}<em></em><span>${['刀布币','半两钱','马蹄金','开元通宝','钱文与交子','中统钞','宝钞与银锭','龙纹银币'][i]}</span></button>`).join('')}</div>`}
function link(s,url){return '<a target="_blank" rel="noopener" href="'+url+'">'+s+' ↗</a>'}
function note(c){
if(c.detail)return c.detail
let info=[...realms,...trails].find(x=>x[1]===c.stem&&x[4])
if(info)return info[4]
if(c.stem==='宋-01')return oldSong.split('|')[1]
if(c.stem==='宋-11')return '这幅图常被用来讲解交子。北宋交子原钞未见可靠实物，图片仅供理解纸币的兴起。'
if(c.stem==='宋-12')return '图中为复制品。铜版用于印刷，纸券用于流通，二者的用途不同。'
let n=+c.stem.split('-')[1]
return ({
战国:n===7?'试着沿刀身数一数铸字。关于第二个字的争论，见下文齐国的两段往事。':n===6?'五字刀按刀面文字的数量得名。与六字刀相比，先看字数，再看刀柄末端的圆环。':n===5?'首和双足各有一个孔。“宋子”是下文另举的馆藏实例。':'从肩部看向两足，比较斜直和弧度。空首布的中空部分是辨认早期铲形的重要线索。',
秦:'先右后左读“半两”。把方孔当成分界线，可以看出两边的字怎样适应弧形外缘。',
汉:'先找外缘的凸圈，再看方孔两边。篆书“五”中间的笔画交叉，和今天的写法相差很大。',
唐:n<=4?'乾元元年始铸当十钱，次年又有重轮当五十钱。重轮指钱背的双重外郭，不能单凭正面四字认定面值。':n===6?'安史之乱期间，史思明一方铸行顺天元宝。“顺天”二字把政治主张带到了交易中。同一时期，唐廷也在铸乾元重宝。':'按上、下、右、左的次序读钱名，再顺时针走一次。两种念法都见于唐代钱文的记载。',
宋:n>=11?'这里展示的是交子相关图像资料，不能据此复原北宋原钞。下文提到的会子版属于南宋，和交子分属两种纸币。':[3,4,5,7].includes(n)?'银铤能留下征收和经手的痕迹。例如南宋“出门税”银铤，名字就点明款项与税收有关。再比较图鉴中的五十两和六两，留意轮廓与刻字的位置。':'先看每个字如何挤进方孔和外圆之间。比较皇宋通宝和圣宋元宝，留意篆书的折转与其他书体的疏密。',
元:n===8?'这是一枚权钞钱。国博著录的至正之宝直径达七点八厘米，钱文出自周伯琦。纸币流通的时代，铜钱也能用来表示钞值。':n===3?'至正是元顺帝的年号。元代以纸钞闻名，方孔钱仍然存在，四字围孔的老布局也留了下来。':'先读最上方的钞名，再找金额与下栏的行用规定。中统和至元是两套不同的钞名。',
明:n===5?'两串配贰伯文。沿着边栏找凤纹和枝叶。':n===6?'十串配壹贯。看钞名左右的火焰和四边龙纹。':n>=8?'金银锭要看材质、重量和戳记。“金花银”是折收税粮的白银，名字里有金，实际仍是银。':n===2||n===3?'把孔上和孔下的字连起来，读到皇帝的年号。再看右、左的“通宝”，这个名字从唐朝沿用到了明朝。':'明代铜钱、纸钞和贵金属各有用途，下面选两张钞和一块税银细看。',
清:n===10?'小银锭也有篆书钱文，观察四字如何顺着饼形排列。':[5,6,8,9].includes(n)?'看中心和边缘如何分工。翻看图鉴中同名银币的另一个视面，寻找龙纹、铸造机构和计量文字。':'先辨年号，再辨“通宝”或“重宝”。清钱背面还有机会读到铸局或当值，单看正面常常无法读全。'
})[c.period]}
function read(id){
const related=groups.find(row=>row.some(item=>item.startsWith(id.split('-')[0]+'-'))&&row[0].split('-')[0]===id.split('-')[0]).filter(x=>x!==id)
const e=chapters.findIndex(x=>x[0]===by(id).period)

let c=by(id),a=chapters.find(x=>x[0]===c.period)
$('article').innerHTML=`<aside><button class="zoom" onclick="this.classList.toggle('big')">${pic(c)}<span>点击放大或还原</span></button>${id==='清-翅'?silverCredit():link('查看图像出处',c.source)}</aside><div class="text"><small>${c.period} · 观钱</small><h2>${c.title}</h2><p>${note(c)}</p>
<div class="actions"><button class="minor" onclick="ask('${id}')">问问 AI</button>${paperIndex(id)>=0?'<button class="primary" onclick="explore(3,'+paperIndex(id)+')">纸钞点读</button>':''}${e===0?'<button class="minor" onclick="explore(0)">七国逐一看</button>':e===4?'<button class="minor" onclick="explore(2)">交子之旅</button>':''}<button class="minor" onclick="explore(1,5)">银锭与元宝</button></div>
<h3>${['战国各地','秦国与秦代','汉代','唐代','宋代','元代','明代','清代'][e]} · 再看一件</h3><div class="related">${related.map(k=>`<button onclick="read('${k}')">${pic(by(k))}${by(k).title}</button>`).join('')}</div><hr><small>${c.period} · 时代故事</small>${a.slice(5,8).map(s=>{let [t,p]=s.split('|');return '<h3>'+t+'</h3><p>'+p+'</p>'}).join('')}<hr><h3>延伸阅读 · 馆藏与文献</h3>${a[8].map(i=>{let [t,u]=refs[i];return link(t,u.startsWith('https')?u:'https://www.chnmuseum.cn'+(u.startsWith('/')?'':'/zp/zpml/')+u+'.shtml')}).join(' ')}<p><button class="primary" onclick="d.close();pair=['${id}','${id===a[1]?chapters[(chapters.indexOf(a)+1)%8][1]:a[1]}'];go(2)">与另一件对照</button></p></div>`
if(!d.open)d.showModal();d.scrollTop=0}
d.onclick=e=>{if(e.target===d)d.close()}
function atlas(){m.innerHTML=`<section class="page"><h2>钱币图鉴</h2><div class="tools">${['全部',...chapters.map(a=>a[0])].map(p=>`<button class="${filter===p?'on':''}" onclick="filter='${p}';atlas()">${p}</button>`).join('')}<input type="search" placeholder="搜索钱名或朝代" aria-label="搜索钱名或朝代" oninput="query=this.value;list()"></div><p id="count"></p><div class="grid"></div></section>`;$('input').value=query;list()}
function list(){let arr=COLLECTION.filter(c=>(filter==='全部'||filter===c.period)&&(c.period+c.title+(c.stem==='战国-07'?'齐国刀币':c.stem==='战国-03'?'赵国':c.stem==='战国-展7'?'韩国':'')).includes(query.trim()));$('#count').textContent=arr.length?'共 '+arr.length+' 幅 · 点击图片阅读故事':'没有匹配的图片，请换个钱名或朝代';$('.grid').innerHTML=arr.map(c=>`<button onclick="read('${c.stem}')">${pic(c)}<small>${c.stem}</small>${c.title}</button>`).join('')}
function compare(){m.innerHTML=`<section class="page"><h2>对照赏析</h2><div class="tools">${[['明钞辨面额','明-05','明-06'],['从半两到五铢','秦-01','汉-02'],['从银锭到银币','清-10','清-09'],['元宝与瓷杯','清-翅','清-杯'],['刀与布','战国-07','战国-05'],['元宝两义','宋-06','元-展6'],['金与铜','汉-展8','汉-02']].map(([s,a,b])=>`<button onclick="pair=['${a}','${b}'];compare()">${s}</button>`).join('')}</div><p>任选两幅，点击图片细读。图片按画面适配，不代表实物大小。</p><div class="pair">${pair.map((id,i)=>`<div><select aria-label="选择第${i+1}件" onchange="pair[${i}]=this.value;compare()">${COLLECTION.map(c=>`<option value="${c.stem}" ${id===c.stem?'selected':''}>${c.stem} · ${c.title}</option>`).join('')}</select><button onclick="read('${id}')">${pic(by(id))}</button><p>${note(by(id))}</p></div>`).join('')}</div></section>`}
const tasks=[
['战国-展3','按这件魏布的铭文，150 枚折黄金几锊？','一锊|三锊|五锊',1,'五十当锊，按国博对这件藏品的释读，每五十枚相当于一锊黄金。'],
['元-展6','上海博物馆的扬州银锭上刻着哪两个字？','元宝|开元|天宝',0,'这件至元十三年的银锭背面刻有元宝，宋代铜钱上的元宝则属于钱名。'],
['唐-07','从“开”字起，顺时针读一圈','开元通宝|开通元宝|开宝元通',1,'从上到右、下、左，依次是开、通、元、宝。改成上下右左，就读成了更熟悉的开元通宝。'],
['明-05','两串钱，能读出多少文？','二十文|一千文|二百文',2,'这版明钞每串代表一百文。算一算，五张贰伯文才合一张壹贯。'],
['战国-05','国博另一枚三孔布上的“宋子”指什么？','铸币地名|一位宋朝皇帝|铸造工匠',0,'宋子在今天河北赵县东北一带。另一面写着十二朱，记录重量。'],
['汉-02','钱缘突起的边轮有何用？','标示年号|让磨铜取屑更易被发现|表示当十',1,'若把外圈磨掉，边轮就不完整了。汉代有郭半两已经使用这种办法。'],
['宋-12','四川商人用交子，最直接省下什么？','搬运铁钱的力气|所有税款|纸张开支',0,'商人可以寄存现钱，凭券支取。图为交子相关铜版复制品。'],
['明-09','金花银和哪种物品的运输有关？','花卉|黄金|税粮',2,'在不便水运的地方，将原本征收的米麦折为白银，能减轻长途运输负担。']]
let score=0,results=[]
function play(){if(step===tasks.length){m.innerHTML=`<section class="page"><h2>答对了 ${score} / ${step} 题</h2><button class="primary" onclick="step=score=0;results=[];play()">再试一次</button> <button class="minor" onclick="go(1)">翻阅图鉴</button></section>`;return}
let [id,t,opts]=tasks[step];m.innerHTML=`<section class="page"><div class="pair puzzle"><button onclick="read('${id}')">${pic(by(id))}查看故事</button><div><small>趣味解谜 · ${step+1} / ${tasks.length}</small><h2>${t}</h2><div id="choices">${opts.split('|').map((s,i)=>`<button class="minor" onclick="answer(${i})">${s}</button>`).join('')}</div><div id="result" aria-live="polite"></div></div></div></section>`;if(results[step]!=null)answer(results[step])}
function answer(i){let [,,opts,n,why]=tasks[step];if(results[step]==null&&i===n)score++;results[step]=i;document.querySelectorAll('#choices button').forEach(b=>b.disabled=true);$('#result').innerHTML='<h3>'+(i===n?'答对了':'正确答案是'+opts.split('|')[n])+'</h3><p>'+why+'</p><button class="primary" onclick="step++;play()">'+(step===tasks.length-1?'查看成绩':'下一题')+'</button>'}
function landing(){if(location.hash==='#silver')explore(1,5);else if(location.hash==='#paper')explore(3);else go(0)}
window.addEventListener('hashchange',landing)
landing()