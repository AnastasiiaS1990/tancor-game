const overlays = [...document.querySelectorAll(".overlay")];
const art = document.getElementById("art");
const toast = document.getElementById("toast");
function openPanel(id) {
  overlays.forEach(o => { o.classList.toggle("open", o.id === id); o.setAttribute("aria-hidden", o.id === id ? "false" : "true"); });
}
function closePanels() {
  overlays.forEach(o => { o.classList.remove("open"); o.setAttribute("aria-hidden","true"); });
}
document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openPanel(b.dataset.open)));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closePanels));
overlays.forEach(o => o.addEventListener("click", e => { if(e.target === o) closePanels(); }));
document.addEventListener("keydown", e => { if(e.key === "Escape") closePanels(); });

const slotWrap = document.getElementById("slots");
for(let i=1;i<=10;i++){
  const b=document.createElement("button"); b.className="slot"; b.innerHTML=`<b>${String(i).padStart(2,"0")}</b><span>Слот ${i}<small>Пусто</small></span>`;
  b.addEventListener("click",()=>showToast("Этот слот пока пуст. Система сохранений подключится вместе с сюжетом."));
  slotWrap.appendChild(b);
}
const auto=document.createElement("button"); auto.className="slot auto"; auto.innerHTML="<b>A</b><span>Автосохранение<small>Пока нет данных</small></span>";
auto.addEventListener("click",()=>showToast("Автосохранений пока нет.")); slotWrap.appendChild(auto);

function showToast(message){ toast.textContent=message; toast.classList.add("show"); clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600); }

const ranges=["brightness","master","music","sfx"];
ranges.forEach(id=>{
 const el=document.getElementById(id), out=document.getElementById(id+"-out");
 const saved=localStorage.getItem("tancor-"+id); if(saved!==null) el.value=saved;
 const update=()=>{out.value=el.value+"%";localStorage.setItem("tancor-"+id,el.value);};
 el.addEventListener("input",()=>{update();if(id==="brightness") art.style.filter=`brightness(${Number(el.value)/100})`;});
 update();
});
art.style.filter=`brightness(${Number(document.getElementById("brightness").value)/100})`;
const musicToggle=document.getElementById("music-enabled");
musicToggle.checked=localStorage.getItem("tancor-music-enabled")!=="false";
musicToggle.addEventListener("change",()=>localStorage.setItem("tancor-music-enabled",String(musicToggle.checked)));

document.getElementById("begin").addEventListener("click",()=>openPanel("story"));

document.getElementById("exit-button").addEventListener("click",async()=>{
  // In a Tauri desktop build, close the actual app window. Browsers block closing ordinary tabs.
  try {
    const tauriWindow=window.__TAURI__?.window;
    if(tauriWindow?.getCurrentWindow){ await tauriWindow.getCurrentWindow().close(); return; }
  } catch(e) {}
  showToast("В установленной Windows-версии эта кнопка закроет игру. В браузере закрытие вкладки заблокировано.");
});
