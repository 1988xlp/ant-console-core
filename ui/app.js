// 基础版菜单：与旧控制台同名同序，只留基础功能；Pro 模块装上后菜单自动增加。
const MENUS = ["任务执行","链接列表","运行日志","链接设置","模块商城"];
const nav = document.getElementById("nav"), main = document.getElementById("main");
const INSTANCES = [...Array.from({length:30},(_,i)=>String(7891+i)),"Max1","Max2","Max3","XJG1","XJG2","XJG3"];
let selected = new Set(INSTANCES.slice(0,5));

function taskPage(){
  main.innerHTML = `<h1>任务执行</h1>
  <div class="cols">
   <div class="panel"><span class="chip">实例选择</span>
     <button class="btn" id="all">全选</button> <button class="btn" id="none">清空</button>
     <span class="muted" id="cnt" style="float:right"></span>
     <div class="inst" id="inst"></div></div>
   <div class="panel">
     <div class="pool-box">
       <div class="head"><div><h3>节点池</h3><div class="muted">打开控制台自动分阶测速</div></div>
       <span class="alloc">67 个可分配</span><span class="pill">IP时区</span></div>
       <div class="ladder">
         <div class="row"><span class="title"><span style="color:#22a35a">●</span> IP阶梯 <span class="state">已完成 · 保留 29:16</span></span>
         <span class="big">67 可分配</span></div>
         <div class="tiers">
           <div class="tier g sel">● 一阶 <small>优质</small><span class="n">15/18</span><div class="bar"></div></div>
           <div class="tier b">● 二阶 <small>良品</small><span class="n">28/34</span><div class="bar"></div></div>
           <div class="tier y">● 三阶 <small>保底</small><span class="n">24/33</span><div class="bar"></div></div>
         </div>
       </div>
       <div class="stages"><div>延迟分阶</div><div>一阶测速</div><div>二阶测速</div><div>三阶测速</div><div class="on">已完成</div></div>
       <p class="muted">三阶测完，优质、良品、保底三段全部保持点亮；结果保留 30 分钟，倒计时走完自动重测。</p>
     </div>
     <div id="pool"></div></div>
  </div>
  <div class="grid2">
   <div class="panel"><span class="chip">策略</span><span class="muted" style="float:right">执行预览</span>
     <p class="muted">实例分组</p><span class="num">1 ▾</span>
     <p class="muted">链接调度</p><div class="seg"><div class="on">单链</div><div>多链</div><div>组N：3</div></div></div>
   <div class="panel"><span class="chip">窗口排序模式</span>
     <div class="seg" style="margin-top:12px"><div class="on">默认<br><span class="muted">系统排列</span></div>
     <div>平铺<br><span class="muted">窗口并排</span></div><div>堆叠<br><span class="muted">依次错开</span></div>
     <div>窗外<br><span class="muted">最小化</span></div></div></div>
   <div class="panel"><span class="chip">运行参数</span><div style="margin-top:10px">
     超时判定 <span class="num">− 8 +</span> 秒　链接停留 <span class="num">− 45 +</span> 秒<br>
     间隔 <span class="num">− 3 +</span>　波次 <span class="num">− 3 +</span>　循环 <span class="num">− 1 +</span></div></div>
   <div class="panel"><span class="chip">页面脚本</span><div id="scripts"></div></div>
  </div>
  <div class="panel"><span class="chip">智能模拟</span><p class="muted">互动动作</p>
    <div class="seg" id="acts"></div></div>
  <button class="start">▶ 启动</button> <button class="btn">⏸ 暂停</button> <button class="btn">⏹ 停止</button>`;
  const inst = document.getElementById("inst"), cnt = document.getElementById("cnt"), pool = document.getElementById("pool");
  function render(){
    cnt.textContent = `已勾选: ${selected.size} 个实例`;
    inst.innerHTML = INSTANCES.map(n=>`<div class="${selected.has(n)?'sel':''}" data-n="${n}">${n}<span class="dot ${selected.has(n)?'on':''}"></span>0</div>`).join("");
    inst.querySelectorAll("div").forEach(el=>el.onclick=()=>{const n=el.dataset.n;selected.has(n)?selected.delete(n):selected.add(n);render();});
    const DEMO=[["美国-HY2-56",1,"2.95"],["JP 3",1,"1.87"],["JP 2",1,"1.53"],["美国-HY2-35",2,"1.91"],["美国-HY2-31",2,"1.62"]];
    pool.innerHTML = [...selected].slice(0,5).map((n,i)=>{const d=DEMO[i%DEMO.length];
      return `<div class="pool-card"><div class="row"><b>节点组${i+1}–${n}</b><span class="muted">占用0/共89</span><button class="btn pair">配对</button></div>
      <div class="row"><span>${d[0]}</span><span class="mid c${d[1]}">${["","一","二","三"][d[1]]}阶IP 网速达标</span><span class="speed c${d[1]}">${d[2]} MB/s</span></div></div>`;}).join("") || '<p class="muted">未勾选实例</p>';
    pool.querySelectorAll(".pair").forEach(b=>b.onclick=()=>{b.textContent="正在测速…";setTimeout(()=>b.textContent="配对",1600);});
  }
  document.getElementById("all").onclick=()=>{selected=new Set(INSTANCES);render();};
  document.getElementById("none").onclick=()=>{selected.clear();render();};
  render();
  const scripts=["隐身反爬","智能播放","账号检查","遮罩关闭","失败跳过","智能滚动"];
  document.getElementById("scripts").innerHTML = scripts.map(s=>`<div class="tgl">${s}<span class="sw"></span></div>`).join("");
  document.getElementById("acts").innerHTML = ["评论","转发","点赞","收藏","关注"].map(s=>`<div>${s} <span class="sw" style="display:inline-block;vertical-align:middle"></span></div>`).join("");
  main.querySelectorAll(".sw").forEach(sw=>sw.onclick=e=>{e.stopPropagation();sw.classList.toggle("on");});
  main.querySelectorAll(".tiers,.stages").forEach(g=>g.querySelectorAll("div").forEach(d=>d.onclick=()=>{g.querySelectorAll("div").forEach(x=>x.classList.remove("sel","on"));d.classList.add(g.classList.contains("tiers")?"sel":"on");}));
  main.querySelectorAll(".seg").forEach(seg=>seg.querySelectorAll("div").forEach(d=>d.onclick=()=>{seg.querySelectorAll("div").forEach(x=>x.classList.remove("on"));d.classList.add("on");}));
}
function placeholder(name){ main.innerHTML = `<h1>${name}</h1><div class="panel"><p class="muted">${name}页面按旧控制台格式逐个填入。</p></div>`; }
MENUS.forEach((name,i)=>{
  const el=document.createElement("div"); el.textContent=name; if(i===0)el.className="on";
  el.onclick=()=>{nav.querySelectorAll("div").forEach(d=>d.classList.remove("on"));el.classList.add("on");
    name==="任务执行"?taskPage():placeholder(name);};
  nav.appendChild(el);
});
taskPage();

function fit(){const m=document.querySelector("main");const k=Math.min(1,m.clientHeight/1360,m.clientWidth/1480);main.style.transform=`scale(${k})`;main.style.width=(100/k)+"%";}
addEventListener("resize",fit);fit();
