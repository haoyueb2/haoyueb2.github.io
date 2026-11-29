
const data=JSON.parse(document.getElementById('lesson-data').textContent);
let current=0,timer=null;
const $=id=>document.getElementById(id);
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const node=(id,label,sub='')=>`<div class="node" id="${id}">${escape(label)}${sub?`<small>${escape(sub)}</small>`:''}</div>`;
function setup(){
 let s='';
 switch(data.slug){
 case 'task_tree':s=`<div class="tree">${node('r','T1','cook dinner')}<div class="branches"><div class="branch">${node('a','T2','buy groceries')}${node('c','T4','vegetables')}</div><div class="branch">${node('b','T3','set table')}</div></div></div>`;break;
 case 'invoice':s=`<div class="flow">${node('pay','payment 300')}<span class="arrow">→</span>${node('rule','ID → exact → tolerance')}</div><div class="rows">${['a: 300 / Jan 03','b: 299 / Jan 01','old: 305 / Jan 01'].map((x,i)=>`<div class="entry" id="row${i}">${x}</div>`).join('')}</div>`;break;
 case 'kyc':s=`<div class="tokens">${['CSV','六列/长度','禁词','词集合','50%'].map((x,i)=>node('k'+i,x)).join('<span class="arrow">→</span>')}</div><pre id="live-output"></pre>`;break;
 case 'portfolio':s=`<div class="ledger"><div>现金<div class="metric" id="cash">200000</div><div class="bar"><i id="cashbar" style="width:100%"></i></div></div><div>AAPL 股数<div class="metric" id="shares">0</div><div class="bar"><i id="sharebar" style="width:0%"></i></div></div></div><div class="flow">${node('trade','尚无交易')}<span class="arrow">→</span>${node('valuation','等待估值')}</div>`;break;
 case 'rebalance':s=`<div class="balance-grid">${['AU','US','MX','SG','FR'].map(x=>`<div class="account"><b id="amt${x}"></b><div class="column"><div class="fill" id="fill${x}"></div></div>${x}</div>`).join('')}</div><div class="flow" id="transfer"></div>`;break;
 case 'aid':s=`<div class="tokens">${['03','ABC','02','DE','0'].map((x,i)=>`<span class="token" id="token${i}">${x}</span>`).join('')}</div><pre id="live-output"></pre>`;break;

 case 'shipping':s=`<div class="flow">${[1,2,3,4,5].map(x=>node('unit'+x,'第'+x+'件',x<=2?'第一档':'第二档')).join('')}</div><div class="ledger"><div>第一档费用<div class="metric" id="tier1"></div></div><div>第二档费用<div class="metric" id="tier2"></div></div></div><p id="total-cost"></p>`;break;
 case 'authorization':s=`<div class="tokens">${['t1 规则','t5 R1','t10 R2','t20 规则'].map((x,i)=>node('event'+i,x)).join('<span class="arrow">→</span>')}</div><pre id="active-rules"></pre><div class="rows"><div class="entry" id="r1">R1 等待处理</div><div class="entry" id="r2">R2 等待处理</div></div>`;break;
 case 'roles':s=`<div class="tree">${node('org','r / org','u1 admin')}<div class="branches"><div class="branch">${node('work','w / workspace','u2 viewer')}${node('proj','p / project','u3 editor')}</div><div class="branch">${node('sibling','s / sibling')}</div></div></div><p id="role-output"></p>`;break;
 case 'currency':s=`<div class="flow">${node('aud','10 AUD')}<span class="arrow">→</span>${node('usd','7 USD','×0.7')}<span class="arrow">→</span>${node('cad1','8.4 CAD','×1.2')}</div><div class="flow">${node('aud2','10 AUD')}<span class="arrow">→</span>${node('jpy','1000 JPY','×100')}<span class="arrow">→</span>${node('cad2','11 CAD','×0.011')}</div><p id="chosen-path"></p>`;break;
 case 'fraud':s=`<div class="flow">${node('charge1','charge 1','fraud')}${node('charge2','charge 2','fraud')}${node('charge3','charge 3','fraud')}</div><div class="ledger"><div>风险计数<div class="metric" id="fraud-count"></div></div><div>总笔数<div class="metric" id="total-count"></div></div></div><div class="bar"><i id="fraud-bar"></i></div><p id="fraud-status"></p>`;break;
 case 'bike_paths':s=`<div class="flow">${node('path0','0 → 1 → 3','cost=2，无自行车道')}${node('path1','0 → 2 → 3','cost=2，有自行车道')}${node('path2','0 → 3','cost=5，有自行车道')}</div><pre id="path-output"></pre>`;break;
 case 'ring':s=`<div class="ring">${Array.from({length:6},(_,i)=>{const a=(i*60-90)*Math.PI/180;return `<div class="node" id="pos${i}" style="left:${50+32*Math.cos(a)}%;top:${50+32*Math.sin(a)}%">${i}<small id="vis${i}">0次</small></div>`}).join('')}<i class="cursor" id="ring-cursor"></i></div>`;break;
 default:s=`<div class="rows">${data.steps.map((x,i)=>`<div class="entry" id="row${i}">${escape(x[0])}<div class="bar"><i style="width:0%" id="bar${i}"></i></div></div>`).join('')}</div>`;
 }
 $('diagram').innerHTML=s;
}
function mark(id,cls='active'){const e=$(id);if(e)e.classList.add(cls)}
function draw(){
 document.querySelectorAll('.active,.done').forEach(e=>e.classList.remove('active','done'));
 $('counter').textContent=`${current+1} / ${data.steps.length}`;
 $('prev').disabled=current===0;$('next').disabled=current===data.steps.length-1;
 $('step-title').textContent=data.steps[current][0];$('step-text').textContent=data.steps[current][2];$('trace').textContent=data.steps[current][1];
 $('progress').style.width=`${100*(current+1)/data.steps.length}%`;
 $('progressbar').setAttribute('aria-valuenow',current+1);
 switch(data.slug){
 case 'task_tree': if(current===0)mark('r');else if(current===1){mark('a');mark('c')}else if(current===2){mark('a');mark('b')}else{mark('a','done');mark('c');mark('b')}break;
 case 'invoice': $('row0').textContent=current<2?'a: 300 / Jan 03 → 精确候选':'near: 299 / Jan 03 → 容差候选';$('row1').textContent='b: 299 / Jan 01';$('row2').textContent='old: 305 / Jan 01 → 容差候选';if(current===0)mark('pay');if(current===1)mark('row0','done');if(current===2){mark('row0');mark('row1');mark('row2')}if(current===3)mark('row2','done');break;
 case 'kyc':for(let i=0;i<=Math.min(current+1,4);i++)mark('k'+i,i<current?'done':'active');$('live-output').textContent=['col2 = "Blue, MOON LLC"','六列非空 ✓  col5.length=9 ✓','{blue, moon} / {blue, moon} / {moon, site}','100% 或 50% → VERIFIED'][current];break;
 case 'portfolio':{let c=[200000,197600,198900,198900][current],q=[0,20,10,10][current];$('cash').textContent=c;$('shares').textContent=q;$('cashbar').style.width=`${c/2000}%`;$('sharebar').style.width=`${q*5}%`;$('trade').textContent=['起始状态','buy 20 ×120','sell 10 ×130','current price=200'][current];$('valuation').textContent=current===3?'total=200900':'现金 + 持仓';mark(current===3?'valuation':'trade');break}
 case 'rebalance':{const vals=[[80,140,110,120,70],[100,120,110,120,70],[100,100,100,120,100],[100,100,100,120,100]][current];['AU','US','MX','SG','FR'].forEach((x,i)=>{$('amt'+x).textContent=vals[i];$('fill'+x).style.height=`${vals[i]/150*100}%`});$('transfer').textContent=['缺口：AU20，FR30','US → AU 20','US → FR 20；MX → FR 10','总额守恒：520；所有账户 ≥100'][current];break}
 case 'aid':for(const i of [[0],[1,2],[3,4],[4]][current])mark('token'+i);$('live-output').textContent=['cursor=0, length=03','output=[ABC], cursor=5','output=[ABC, DE], terminator=0','RID expansion: explicit A + [A,B] → [A,B]'][current];break;

 case 'shipping':{
  for(let i=1;i<=5;i++)mark('unit'+i,i<=2?'active':'done');
  $('tier1').textContent=current>=2?'1000':'2000';$('tier2').textContent='2700';
  $('total-cost').textContent=['5件分为前2件和后3件','增量模式：2000 + 2700 = 4700','混合模式：1000 + 2700 = 3700','q=0:0 → q=1:1000 → q=2:1000 → q=3:1900'][current];
  if(current===3){$('tier1').textContent='q=0 → 0';$('tier2').textContent='q=3 → 900'}break;
 }
 case 'authorization':{
  const upto=[0,0,2,3][current];for(let i=0;i<=upto;i++)mark('event'+i,i===upto?'active':'done');
  $('active-rules').textContent=current===3?'active: merchant=bobs_burgers, card=222':'active: merchant=bobs_burgers';
  $('r1').textContent=current>=2?'t5 R1 5.60 REJECT':'R1 等待处理';$('r2').textContent=current>=2?'t10 R2 500.00 APPROVE':'R2 等待处理';
  if(current>=2){mark('r1');mark('r2','done')}break;
 }
 case 'roles':mark(current===0?'org':current===1?'proj':current===2?'work':'proj');
  if(current===2)mark('org','done');$('role-output').textContent=['账户树：角色向下传播','u1 在r，u2在w，u3在p','查询w：祖先链w→r，只能得到u1/u2','筛选admin+editor：必须两个角色都具备'][current];break;
 case 'currency':{
  const ids=[['aud','aud2'],['aud','usd','cad1'],['aud2','jpy','cad2'],['cad2']][current];ids.forEach(x=>mark(x,current===2?'done':'active'));
  $('chosen-path').textContent=['两条候选有向路径','第一条得到 8.4 CAD','第二条得到 11 CAD → 更优','本地范围：DAG，不含套利环'][current];break;
 }
 case 'fraud':{
  for(let i=1;i<=3;i++)mark('charge'+i,i===2&&current>=2?'active':'done');
  $('charge2').innerHTML=current>=2?'charge 2<small>已争议 → 非风险</small>':'charge 2<small>fraud</small>';
  const f=current>=2?2:3;$('fraud-count').textContent=f;$('total-count').textContent=3;$('fraud-bar').style.width=(f/3*100)+'%';
  $('fraud-status').textContent=current>=2?'2/3 < 0.8 → 退出风险集合':'3/3 ≥ 0.8 且总笔数≥2 → 风险';break;
 }
 case 'bike_paths':{
  if(current===0){mark('path0');$('path-output').textContent='过滤无车道或已封闭的边；封闭(1,0)也关闭(0,1)'}
  if(current===1){mark('path1');$('path-output').textContent='复合成本独立例：2 + 2×2 + 3×2 = 12'}
  if(current===2){mark('path0');mark('path1');$('path-output').textContent='允许 0→1→3；不允许 0→1→0→3（重复节点）'}
  if(current===3){mark('path0','done');mark('path1','done');$('path-output').textContent='不做过滤时排序：\n(2,[0,1,3])\n(2,[0,2,3])\n(5,[0,3])'}break;
 }
 case 'ring':{const counts=[[1,0,0,0,0,0],[1,0,1,0,1,0],[2,0,2,0,2,0],[3,0,3,0,2,0]][current],pos=[0,4,4,2][current];for(let i=0;i<6;i++)$('vis'+i).textContent=counts[i]+'次';mark('pos'+pos);const a=(pos*60-90)*Math.PI/180;$('ring-cursor').style.setProperty('--x',50+25*Math.cos(a));$('ring-cursor').style.setProperty('--y',50+25*Math.sin(a));break}
 default:for(let i=0;i<data.steps.length;i++){if(i===current)mark('row'+i);if(i<current)mark('row'+i,'done');$('bar'+i).style.width=i<=current?'100%':'0%'}
 }
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='自动播放'}
$('prev').onclick=()=>{stop();current=Math.max(0,current-1);draw()};
$('next').onclick=()=>{stop();current=Math.min(data.steps.length-1,current+1);draw()};
$('reset').onclick=()=>{stop();current=0;draw()};
$('play').onclick=()=>{if(timer){stop();return}if(current===data.steps.length-1){current=0;draw()}$('play').textContent='暂停';timer=setInterval(()=>{if(current===data.steps.length-1){stop();return}current++;draw();if(current===data.steps.length-1)stop()},3200)};
$('walkthrough').addEventListener('toggle',()=>{if(!$('walkthrough').open)stop()});
window.addEventListener('pagehide',stop);
setup();draw();
