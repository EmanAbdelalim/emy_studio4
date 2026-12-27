/* Dark / light mode */

function curDark(){ var t=document.documentElement.getAttribute("data-theme"); if(t) return t=="dark"; return window.matchMedia("(prefers-color-scheme: dark)").matches; }
function toggleTheme(){ var d=!curDark(); document.documentElement.setAttribute("data-theme",d?"dark":"light"); try{ localStorage.setItem("theme",d?"dark":"light"); }catch(e){} nav(); }
try{ var th=localStorage.getItem("theme"); if(th) document.documentElement.setAttribute("data-theme",th); }catch(e){}
