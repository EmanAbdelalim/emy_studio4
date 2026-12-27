/* Small helpers: shortcuts, escaping and saving data in the browser */

var $ = function(id){ return document.getElementById(id); };
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
var MEM={};
function ld(k,d){ try{ var v=localStorage.getItem(k); if(v) return JSON.parse(v); }catch(e){} return MEM[k]!==undefined?JSON.parse(MEM[k]):d; }
function sv(k,v){ MEM[k]=JSON.stringify(v); try{ localStorage.setItem(k,MEM[k]); }catch(e){} }
function pid(i){ for(var j=0;j<P.length;j++){ if(P[j].id==i) return P[j]; } }
function egp(n){ return "EGP "+n; }
