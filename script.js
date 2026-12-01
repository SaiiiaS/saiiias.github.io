(function(){
  var r=document.documentElement,k="theme";
  try{var s=localStorage.getItem(k);if(s)r.dataset.theme=s}catch(e){}
  document.getElementById("theme").onclick=function(){
    var dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
    r.dataset.theme=dark?"light":"dark";
    try{localStorage.setItem(k,r.dataset.theme)}catch(e){}
  };
  document.getElementById("y").textContent=new Date().getFullYear();
})();
