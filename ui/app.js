// 壳骨架：菜单与页面容器。模块内容逐个接入，未安装的 Pro 模块显示商城入口。
const MENUS = ["实例","节点池","任务执行","运营执行","素材库","秘书林悦","模块商城","设置"];
const nav = document.getElementById("nav");
const page = document.getElementById("page");
MENUS.forEach((name, i) => {
  const el = document.createElement("div");
  el.textContent = name;
  if (i === 0) el.className = "on";
  el.onclick = () => {
    nav.querySelectorAll("div").forEach(d => d.classList.remove("on"));
    el.classList.add("on");
    page.textContent = name + "（待接入）";
  };
  nav.appendChild(el);
});
