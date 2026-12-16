const silverSource='https://collections.culture.tw/Object?RNO=ODMtMDI3MDc%3D&SYSUID=14'
const metal=[
['侧面','silver1','看两端翘起的“翅”','馆方把这种形状称作马蹄形。从侧面看，它却像一艘小船。两头的边缘抬起，中间低，底部圆鼓鼓的。这件清末湖南官钱局银锭长 11.5 厘米，重 1862 克。把它与唐代长条银铤、清代饼形碎银并排，能看出银锭并没有一套固定的外形。不同地区、用途和铸造规格，都留下了各自的样子。'],
['俯视','silver0','俯视时，翘起的两端不见了？','换到正上方，同一件银锭的轮廓接近椭圆。上方读“湖南”，下方是“官钱局”，左右两道竖戳都写“宣统年月”。这些印记交代铸造机构和税收年代。中间橙红色的图形是馆方图片水印，别把它当成银锭上的戳记。'],
['底面','silver2','翻过来，怎么全是小孔？','看靠右的一片，密密麻麻的圆孔很像蜂窝。馆方著录也特别提到圆底和这些孔洞。换一个角度，能看见铸造时留下的表面痕迹。仅靠孔洞多少，无法判断银子的成色和真伪。'],
['元宝形杯','cup','金灿灿的“元宝”，竟然是只杯子？','这件清代景德镇瓷杯制于十九世纪上半叶，表面饰金，借用了银锭两端高、中间低的轮廓。大都会艺术博物馆把它归在陶瓷类。今天常见的“招财进宝”摆件也借用这种轮廓传达求财的愿望。看见熟悉的外形，还要看材质、刻字和用途，才能知道手里的是钱、器皿还是吉祥装饰。']]
const plateLinks=["https://www.chnmuseum.cn/zp/jzrgs/202407/t20240708_269476.shtml","https://www.chnmuseum.cn/zp/zpml/hb/202202/t20220228_253802.shtml","https://www.chnmuseum.cn/zp/zpml/hb/202208/t20220804_256875.shtml","https://www.chnmuseum.cn/zp/zpml/201812/t20181218_25374.shtml","https://www.chnmuseum.cn/zp/zpml/201812/t20181218_23617.shtml","https://www.chnmuseum.cn/zp/zpml/hb/202203/t20220302_254090.shtml"]
const credit='文化部典藏网 · 国立历史博物馆 · 湖南官钱局银锭 83-02707'
const cupURL='https://www.metmuseum.org/art/collection/search/46838'
const paperLinks=[['何平 · 成都交子的信用与发行','https://www.nopss.gov.cn/n1/2023/0911/c219544-40075019.html'],['中国青年网 · 千斯仓版考证','https://wenhua.youth.cn/zt/jb/jbwh/202405/t20240514_15252555.htm']]
const papers=[
['交子之谜','宋-11','“千斯仓”图与交子','宋代纸币研究图像 · 不能认定为北宋交子原钞','coin-4-11-raw.webp',444/700,
[[78,39,'读小字','除四川外，许于诸路州县公私从便主管，并同见钱七百七十陌流转行使。','四川的交子，为什么写着“除四川外”？','从右往左，逐列往下读。这段话划出流通范围，也说明如何按现钱计值。开头四字偏偏把四川排除在外，而交子正是在四川兴起的。有学者把它与南宋李曾伯奏章中提到的东南会子相联系，认为这是会子的一块印版。围绕它的性质一直有讨论，不能把这段话照搬为北宋交子的原文。'],
[25,24,'数钱纹','上栏 · 两排十枚方孔钱','画了十枚，就只值十文吗？','画面上每排五枚，中间的文字却写着“七百七十陌”。宋代有一种叫省陌的计数习惯，官用时可以七十七枚算作一百文，十组正好七百七十枚。按这种解释，一贯的账面数与实际枚数可以不同。各地行市还有不同算法，钱纹不能照枚数直接算面额。'],
[72,72,'看人物','千斯仓','谁在把袋子搬进仓？','下方有屋舍和搬运重物的人，旁边有“千斯仓”题字，研究者就用这三个字给这幅图起名。宋人记载交子也会印房屋、树木、人物，所以这幅图曾经很容易让人联想到交子。相似的画面是线索，能在什么地方用，还得接着读文字。'],
[31,49,'查史料','宋人记载 · “朱墨间错，以为私记”','那真正的早期交子写了什么？','这一条来自李攸《宋朝事实》，并非图上的字。铺户用同样的纸印出屋木人物，再各自签押、写隐秘的记号，红黑两色交错。金额还可以临时填写。想象一位绢商拿着券来取现，铺户要认出自家的押记，再核对填了多少贯。李攸还记下，每贯兑取现钱曾收三十文费用。'],
[0,0,'兑钱风波','宋人记载 · “关闭门户不出”','大家一起来兑钱，铺户关了门','李攸写过这样一幕。人们拿着交子一齐上门索钱，铺户索性关门不出。门外的人越聚越多，惊动了官府。即便官员出面，有人拿着一贯的券，往往也只能拿回七八百文。这时，铺户纵然认得自己的押记，也拿不出足够的铁钱。后来朝廷决定设益州交子务，官府接手了发行的职责。']]],
['南宋会子','宋-版','行在会子库铜钞版','中国国家博物馆 · 印制会子的铜版','item1-0.jpg',1,
[[49,58,'认机构','行在会子库','“行在”是哪座城？','先点“模拟印在纸上”，再从右向左看横排的字。行在指皇帝驻跸之处，这里是南宋的临安，今天的杭州。会子库是发行会子的机构。这五个字告诉收钱的人，可以追溯到哪一家官署。'],
[27,33,'换面额','壹贯文 · 壹百拾','为什么不用每次都重刻一整版？','看上半部文字两侧的长框。国博著录说明，表示面额和料号的字块可以取下更换。要换金额或印制批次时，工匠只需替换对应的活字，周围的大段文字和纹饰还能继续使用。'],
[49,35,'读条文','上栏 · 伪造会子法','为什么把法律印给每个收钱的人看？','两侧长框之间挤着密集的字，摘录的是当时惩治伪造会子的法律。票面一边告诉持有人这张钱归谁发行、面额多少，一边把违反规定的后果传到每一次交易中。再看明代宝钞，告发者能得到什么奖励也写了上去。']]],
['中统钞','元-读','中统元宝交钞','中国国家博物馆 · 壹贯文省','item5-0.jpg',246/350,
[[50,35,'读面额','壹贯文省','末尾的“省”是地名吗？','中央两列大字合起来读作“壹贯文省”。这里的“省”与省陌计钱有关。把它和宋代图上的七百七十陌放在一起，就能看到铜钱时代的计数习惯怎样留在纸上。'],
[77,36,'辨文字','汉字与八思巴字','同一栏里，为什么有两套字？','金额两边各有两行字，一行汉字，一行八思巴字。左右排列相反，下面还要留出字料、字号的位置。大字给人先认钱，小字则帮人核对它的身份。'],
[70,69,'看税款','宣课差役内并行收受','一位商人为什么肯收这张纸？','这几字说明交纳相关税课和差役款时可以使用这种钞。商人知道收到的纸钞有地方用出去。国家愿意收回自己发行的纸，是信用能够成立的重要一环。']]],
['至元钞','元-钞','至元通行宝钞','中国国家博物馆 · 贰贯','item2-0.jpg',3297/3307,
[[47,17,'辨钞名','至元通行宝钞','两张都写“贯”，能直接对换吗？','1287 年，元朝开始发行至元钞。新钞一贯折中统钞五贯，所以图上这张至元钞贰贯，按当时规定抵中统钞十贯。看面额前要先读顶上的钞名。'],
[51,37,'数钱贯','贰贯','把两贯钱画在纸上','大字下方有两贯钱纹。它把用绳穿起来的铜钱搬到了桑皮纸上。换看明代壹贯钞，你会发现那张画了十串。同样用钱串表达金额，图案和数量之间的约定却不一样。'],
[50,65,'看奖惩','首告者赏银五定','谁能拿到这笔赏银？','这里的“定”按国博释文指锭。下栏把最先告发伪造者能得的奖励也写了出来。收钱的人每天接触纸钞，也就成了最有机会发现可疑钞票的人。']]],

['明贰伯文','明-05','大明通行宝钞 · 贰伯文','中国国家博物馆 · 看两串铜钱','item4-0.jpg',211/350,
[[48,29,'读大字','贰伯文','这个“伯”该怎么读？','这里“伯”作“百”用，整行就是二百文。用手遮住这三个字，再去看下面的钱串，图案也能帮人辨认面额。'],
[49,44,'数钱串','两串钱 · 每串一百文','五张这样的钞，能换几张壹贯钞？','画中的两串代表二百文。凑足五张，图上正好有十串，合一千文。切到壹贯钞，再从图里数一遍，就知道两种面额怎样相互对应。'],
[12,47,'寻凤纹','凤纹与缠枝花','钱钞的花边也会变','顺着左边的外框找枝叶和凤纹，再看壹贯钞同一个位置的龙纹。把这两件国博藏品并排，除了中间的数字和钱串，外围纹饰也提供了分辨两版的线索。'],
[52,72,'找红印','大明宝钞之印 · 宝钞提举司印','一张钞票，为什么盖两方印？','上面的一方写出钞名，下面的一方留下经办机构的名字。如今墨色和印色都已褪淡，印文据国博著录释读。试把它和南宋铜版的“行在会子库”放在一起，看看官署怎样留下自己的名字。']]],
['明壹贯','明-06','大明通行宝钞 · 壹贯','中国国家博物馆 · 看十串铜钱','item3-0.jpg',227/350,
[[50,10,'辨钞名','大明通行宝钞','抬头先看哪六个字？','最上方六个字从右向左读。大明点明发行的朝廷，通行表示这张钞要拿到市面上去用。钞名两旁还留有火焰图案。往下移，才轮到持有人最关心的金额。'],
[50,46,'数钱串','壹贯 · 十串钱','一张纸能装下多少铜钱？','十串，每串代表一百文，合起来是一千文。卖布的人即使看不清上头的大字，也可以借助钱串判断面额。这里说的是票面规定，实际能买多少布，还得看当时的物价和纸钞的行情。'],
[50,70,'读赏格','伪造者斩，告捕者赏银贰佰伍拾两','为何在钱上印一份悬赏？','这段话警告伪造者，同时许诺给告发并协助捕获者二百五十两银子。纸张本身值不了一贯，人人肯接手，得靠对发行者与真伪的信任。把惩罚和奖励印在每一张钞上，连摊主找零时也能看见这条告示。'],
[87,38,'找龙纹','四边龙纹','两张明钞，花边哪里不同？','用眼睛沿着外框走一圈。壹贯钞四周有龙纹，贰伯文钞换成了凤纹和缠枝花。读到金额，再核对钱串和边框，就能从三个地方分辨这两件展品。']]]]
strips.push('纸钞点读')
trails.push(['翘翅元宝','清-翅'])
function addExhibit(stem,title,image,source,detail){
const period=stem[0]
COLLECTION.push({period,title,stem,source,cut:'assets/'+image,detail})
groups[chapters.findIndex(c=>c[0]===period)].push(stem)}
addExhibit('清-翅','湖南官钱局银锭 · 翘翅元宝','silver1.jpg',silverSource,metal[0][3]+metal[1][3].split('中间橙')[0])
addExhibit('清-杯','元宝形描金瓷杯 · 生活器物','cup.jpg',cupURL,metal[3][3])
for(const [i,j] of [[1,1],[2,5],[3,2]]){
let [,id,h,,file,,spots]=papers[i];addExhibit(id,h,file,plateLinks[j],spots[0][5]+' '+spots[1][5])}
findCoin('宋-11').title='交子相关图像 · “千斯仓”印样'
findCoin('宋-11').detail=papers[0][6][0][5]
chapters[4][7]='交子上写了多少钱？|据李攸《宋朝事实》，早期铺户会在交子上印出屋木人物，各自签押、暗记，金额可以临时填写。图中的“千斯仓”印样却有“除四川外”四字，和交子在四川起源形成反差。它的身份有争议。点开“纸钞点读”，读读这段话，再试着翻转南宋会子铜版。'
chapters[4][8].push(...paperLinks.map(q=>refs.push(q)-1),refs.push(['国博 · 行在会子库铜钞版',plateLinks[1]])-1)
function paperIndex(id){let n=papers.findIndex(a=>a[1]===id);return n>=0?n:id==='宋-12'?0:['元-01','元-09'].includes(id)?2:['元-02','元-10'].includes(id)?3:id==='明-01'?5:-1}
function silverCredit(){return link(credit,silverSource)+' · '+link('CC BY 3.0 TW+','https://creativecommons.org/licenses/by/3.0/tw/')}
function drawSilver(i=0){
let [angle,file,title,body]=metal[i],cup=i===3,id=cup?'清-杯':'清-翅'
$('#topic').innerHTML=`<div class="tools">${trails.map(([label],j)=>`<button class="${j===5?'on':''}" onclick="special(1,${j})">${label}</button>`).join('')}</div>
<div class="exhibit"><div class="plate"><img class="metal" src="assets/${file}.jpg" alt="${by(id).title} · ${angle}"><div class="tools">${metal.map(([label],j)=>`<button class="${j===i?'on':''}" onclick="drawSilver(${j})">${label}</button>`).join('')}</div></div>
<div aria-live="polite"><small>${cup?'清 · 景德镇描金瓷杯':'清宣统 · 湖南官钱局银锭　/　'+angle}</small><h2>${title}</h2><p>${body}</p>
<div class="actions"><button class="primary" onclick="drawSilver(${(i+1)%4})">${['看戳记','翻到底面','看元宝形杯','回到银锭'][i]}</button><button class="minor" onclick="pair=['清-翅','${cup?'清-杯':'清-10'}'];go(2)">并排看${cup?'银锭与瓷杯':'两种银锭'}</button><button class="minor" onclick="ask('${id}')">问问导览</button></div><div class="credit">${cup?link('大都会艺术博物馆 · 公共领域',cupURL):silverCredit()}</div></div></div>`}
function drawPaper(i=0,n=0,mirror=false){
const [label,id,title,caption,file,ratio,spots]=papers[i],spot=spots[n],flip=i===1,refsFor= i===0?[['图像出处',by(id).source],...paperLinks]:[['中国国家博物馆 · 藏品释文',plateLinks[[0,1,5,2,4,3][i]]]]
$('#topic').innerHTML=`<div class="tools">${papers.map(([s],j)=>`<button class="${i===j?'on':''}" onclick="drawPaper(${j})">${s}</button>`).join('')}</div>
<div class="exhibit"><div class="plate">
<div class="sheet" style="--ratio:${ratio}"><img src="assets/${file}" alt="${title}" style="transform:scaleX(${mirror?-1:1})">${spots.map(([x,y,s],j)=>i===0&&j>=3?'':`<button class="pin ${n===j?'active':''}" style="left:${mirror?100-x:x}%;top:${y}%" aria-label="点读 · ${s}" onclick="drawPaper(${i},${j},${mirror});if(innerWidth<=760)document.querySelector('.marks').scrollIntoView({block:'center'})">${j+1}</button>`).join('')}</div>
<div class="actions">${flip?`<button class="minor" onclick="drawPaper(1,${n},${!mirror})">${mirror?'还原铜版':'模拟印在纸上'}</button>`:''}<button class="minor" onclick="read('${id}')">放大看原图</button><button class="minor" onclick="this.textContent=document.querySelector('.sheet').classList.toggle('plain')?'显示标记':'隐藏标记'">隐藏标记</button></div></div>
<div><small>${caption}</small><h2>${title}</h2>
<div class="tools marks">${spots.map((s,j)=>`<button class="${j===n?'on':''}" onclick="drawPaper(${i},${j},${mirror})">${i===0&&j>=3?(j===3?'另查史料':'兑钱风波'):(j+1)+' '+s[2]}</button>`).join('')}</div>
<div aria-live="polite"><blockquote>${spot[3]}</blockquote><h3>${spot[4]}</h3><p>${spot[5]}</p></div>
<div class="actions"><button class="primary" onclick="drawPaper(${n===spots.length-1?(i+1)%6+',0':i+','+(n+1)+','+mirror})">${n===spots.length-1?'下一件 · '+papers[(i+1)%6][0]:'下一处 · '+spots[n+1][2]}</button><button class="minor" onclick="ask('${id}')">问问导览</button>${!i?'<button class="minor" onclick="tours(2)">走进交子铺</button>':''}</div><div class="credit">${refsFor.map(t=>link(...t)).join('　')}</div></div></div>`}
