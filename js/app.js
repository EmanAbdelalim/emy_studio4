/* Navigation bar and router (decides which page to show) */

function nav(){
  var c=ld("cart",[]).reduce(function(s,x){return s+x.q;},0), u=ld("current",null), h=(location.hash||"#home").slice(1).split("-")[0];
  var m=[["home","Home"],["shop","Shop"],["custom","Custom Orders"]].map(function(x){ return '<a href="#'+x[0]+'" class="'+(h==x[0]?"on":"")+'">'+x[1]+'</a>'; }).join("");
  $("mid").innerHTML=m;
  $("right").innerHTML='<a href="#" onclick="toggleTheme();return false" title="Switch dark / light mode">'+(curDark()?"☀ Light":"☾ Dark")+'</a><a href="#cart">Cart ('+c+')</a>'+(u?'<a href="#account" class="pill">☺ '+esc(u.name.split(" ")[0])+'</a>':'<a href="#login">Log in</a><a href="#signup" class="pill">Sign up</a>');
}
function route(){
  var h=(location.hash||"#home").slice(1), i=h.indexOf("-"), v=i<0?h:h.slice(0,i), a=i<0?"":h.slice(i+1);
  if(!V[v]){ v="home"; }
  $("app").innerHTML=V[v](a); nav(); window.scrollTo(0,0);
  if(v=="shop") drawGrid(); if(v=="cart") sumDraw(); if(v=="signup") rules();
  if(v=="product"){ drawStars(); drawRevs(a); }
}
window.addEventListener("hashchange",route); route();
