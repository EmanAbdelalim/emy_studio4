/* Log in and Sign up pages */

V.login = function(){ return authBox("Welcome Back","Log in to see your orders and favorites.",'<form onsubmit="return false"><label>Email or Username</label><input id="le"><div class="err" id="lee"></div><label>Password</label><input id="lp" type="password"><a href="#login" onclick="tg(\'lp\')" style="font-size:13px">Show / hide password</a><div class="err" id="lpe"></div><div class="row" style="margin:12px 0"><label style="font-weight:400;margin:0"><input type="checkbox" style="width:auto"> Remember me</label><a href="https://www.instagram.com/emy4_studio/" target="_blank" rel="noopener">Forgot password?</a></div><button class="btn" style="width:100%" onclick="doLogin()">Log In</button><p style="text-align:center">New to Emy Studio? <a href="#signup">Create an account</a></p></form>'); };
function tg(id){ $(id).type=$(id).type=="password"?"text":"password"; }
function doLogin(){ var e=$("le").value, p=$("lp").value; $("lee").innerHTML=""; $("lpe").innerHTML="";
  if(!e){ $("lee").innerHTML="Email or username is required"; return; } if(!p){ $("lpe").innerHTML="Password is required"; return; }
  var us=ld("users",[]), u=us.filter(function(x){ return x.email==e||x.user==e; })[0];
  if(!u){ $("lee").innerHTML="This user does not exist. Please sign up first."; return; }
  if(u.pass!=p){ $("lpe").innerHTML="Wrong password"; return; }
  sv("current",u); location.hash="account"; }
V.signup = function(){ return authBox("Create Your Account","Save your favorites and check out faster.",'<form onsubmit="return false"><label>Full Name</label><input id="sn"><div class="err" id="sne"></div><label>Username</label><input id="su"><div class="err" id="sue"></div><label>Email</label><input id="se"><div class="err" id="see"></div><label>Password</label><input id="sp" type="password" oninput="rules()"><label>Confirm Password</label><input id="sc" type="password"><a href="#signup" onclick="tg(\'sp\');tg(\'sc\')" style="font-size:13px">Show / hide passwords</a><div class="err" id="spe"></div><div class="rules" id="ru"></div><button class="btn" style="width:100%" onclick="doSign()">Create Account</button><p id="sm" style="text-align:center"></p><p style="text-align:center">Already have an account? <a href="#login">Log in</a></p></form>'); };
function checks(p){ return [["At least 8 characters",p.length>=8],["One uppercase",/[A-Z]/.test(p)],["One lowercase",/[a-z]/.test(p)],["One number",/[0-9]/.test(p)],["One special character",/[^A-Za-z0-9]/.test(p)]]; }
function rules(){ $("ru").innerHTML=checks($("sp").value).map(function(c){ return '<span class="'+(c[1]?"met":"")+'">'+(c[1]?"◉":"○")+" "+c[0]+'</span>'; }).join(""); }
function doSign(){ var n=$("sn").value,u=$("su").value,e=$("se").value,p=$("sp").value,c=$("sc").value,ok=true;
  ["sne","sue","see","spe"].forEach(function(i){ $(i).innerHTML=""; });
  if(n.length<3){ $("sne").innerHTML="Please enter your full name"; ok=false; }
  if(u.length<3){ $("sue").innerHTML="Username must be at least 3 characters"; ok=false; }
  if(!/^[^ @]+@[^ @]+\.[^ @]+$/.test(e)){ $("see").innerHTML="Enter a valid email"; ok=false; }
  if(checks(p).some(function(x){return !x[1];})){ $("spe").innerHTML="Password does not meet all requirements"; ok=false; }
  else if(p!=c){ $("spe").innerHTML="Passwords do not match"; ok=false; }
  var us=ld("users",[]); if(us.some(function(x){return x.email==e||x.user==u;})){ $("see").innerHTML="This email or username is already registered"; ok=false; }
  if(!ok) return; var nu={name:n,user:u,email:e,pass:p,phone:"",addr:""}; us.push(nu); sv("users",us); sv("current",nu); $("sm").className="good"; $("sm").innerHTML="Account created! Taking you to your account…"; setTimeout(function(){ location.hash="account"; },900); }
