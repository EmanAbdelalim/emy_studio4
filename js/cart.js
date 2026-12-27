/* Cart, checkout, order success page */

function addCart(id,col,size,q){ var c=ld("cart",[]); for(var i=0;i<c.length;i++){ if(c[i].id==id&&c[i].col==col&&c[i].size==size){ c[i].q+=q; sv("cart",c); nav(); return; } } c.push({id:id,col:col,size:size,q:q}); sv("cart",c); nav(); }
function addQuick(id){ var p=pid(id); addCart(id,p.col?Object.keys(p.col)[0]:"",p.size?p.size[0]:"",1); flash("Added "+p.n+" to your cart"); }
function addDetail(id){ addCart(id,selCol,selSize,qty); $("added").innerHTML="Added to your cart ✓ <a href='#cart'>View cart</a>"; }

function lines(c){ return c.map(function(x){ var p=pid(x.id); return {x:x,p:p,img:(p.col&&x.col&&p.col[x.col])||p.img}; }); }
V.cart = function(){
  var c=lines(ld("cart",[])); if(!c.length) return head("Your Cart & Checkout","Your cart is empty.",'<a href="#home">Home</a> / Cart')+'<div class="w"><sec><a class="btn" href="#shop">Go to Shop</a></sec></div>';
  var u=ld("current",null)||{};
  var items=c.map(function(l,i){ return '<div class="item"><img src="img/'+l.img+'.jpg" alt=""><div><b>'+esc(l.p.n)+'</b><br><small class="crumb">'+[l.x.col,l.x.size].filter(Boolean).join(" · ")+' · '+egp(l.p.p)+'</small><br><span class="qty" style="margin-top:6px"><b onclick="cq('+i+',-1)">−</b>'+l.x.q+'<b onclick="cq('+i+',1)">+</b></span></div><div style="text-align:right">'+egp(l.p.p*l.x.q)+'<br><a href="#cart" onclick="rm('+i+');route();return false" style="font-size:13px">Remove</a></div></div>'; }).join("");
  var opts=Object.keys(SHIP).map(function(k){ return '<option>'+k+'</option>'; }).join("");
  return '<div class="w"><h1 style="font-size:46px;margin:40px 0 20px">Your Cart &amp; Checkout</h1><div class="two" style="grid-template-columns:1.6fr 1fr;align-items:start"><div><div class="panel"><b>Cart ('+c.length+' items)</b>'+items+'</div><div class="panel"><h3>Delivery details</h3><label>Full name</label><input id="cn" value="'+esc(u.name||"")+'"><label>Phone number</label><input id="cp" value="'+esc(u.phone||"")+'"><label>Address</label><input id="ca"><label>Governorate / City</label><select id="cc" onchange="sumDraw()">'+opts+'</select><label>Additional notes</label><input id="cx"><p id="ce" class="err"></p></div></div><div class="panel"><h3>Order Summary</h3><div id="sum"></div><p id="pe" class="err"></p><button class="btn" style="width:100%;margin:14px 0 4px" onclick="place()">Place Order</button><a class="btn o" style="width:100%;text-align:center" href="#shop">Continue Shopping</a><p style="font-size:13px" class="crumb">Shipping is calculated by governorate. Handmade to order. We will call to confirm your order before shipping.</p></div></div></div>';
};
function subtotal(){ return lines(ld("cart",[])).reduce(function(s,l){ return s+l.p.p*l.x.q; },0); }
function sumDraw(){ if(!$("cc")) return; var s=subtotal(), sh=SHIP[$("cc").value]; $("sum").innerHTML='<div class="row"><span>Subtotal</span><span>'+egp(s)+'</span></div><div class="row"><span>Shipping ('+$("cc").value+')</span><span>'+egp(sh)+'</span></div><div class="row" style="margin-top:12px"><b>Total</b><b>'+egp(s+sh)+'</b></div>'; }
function cq(i,d){ var c=ld("cart",[]); c[i].q=Math.max(1,c[i].q+d); sv("cart",c); route(); }
function rm(i){ var c=ld("cart",[]); c.splice(i,1); sv("cart",c); }
function cleanPhone(p){ p=p.replace(/[^0-9+]/g,""); if(p.indexOf("+20")==0) p="0"+p.slice(3); else if(p.indexOf("0020")==0) p="0"+p.slice(4); else if(p.length==12&&p.indexOf("20")==0) p="0"+p.slice(2); return p; }
function okPhone(p){ return /^01[0-9]{9}$/.test(cleanPhone(p)); }
function showErr(ids,msg){ ids.forEach(function(i){ if($(i)) $(i).innerHTML=msg; }); var t=$(ids[0]); if(t&&t.scrollIntoView) t.scrollIntoView({behavior:"smooth",block:"center"}); }
function place(){
  var n=$("cn").value, ph=$("cp").value, a=$("ca").value, e=$("ce");
  if(n.length<3||!okPhone(ph)||a.length<5){ showErr(["pe","ce"],"Please fill in your full name, an 11-digit phone number starting with 01, and your address."); return; }
  var c=lines(ld("cart",[])), os=ld("orders",[]), id=1043+os.length, sh=SHIP[$("cc").value], s=subtotal();
  var o={id:id,date:new Date().toDateString().slice(4,10),city:$("cc").value,name:n,phone:cleanPhone(ph),addr:a,note:$("cx").value,ship:sh,total:s+sh,status:0,items:c.map(function(l){ return {n:l.p.n,col:l.x.col,size:l.x.size,q:l.x.q,pr:l.p.p,img:l.img}; })};
  os.unshift(o); lastOrder=o; sv("orders",os); sv("cart",[]); sv("last",id); location.hash="success";
}

V.success = function(){ var o=lastOrder||ld("orders",[]).filter(function(x){return x.id==ld("last",0);})[0]; if(!o) return V.home(); return '<div class="w"><div class="panel" style="max-width:600px;margin:50px auto;text-align:center"><div style="width:70px;height:70px;border-radius:50%;background:#dbe5d9;margin:auto;font-size:34px;line-height:70px">✓</div><h1 style="font-size:44px">Thank you, '+esc(o.name.split(" ")[0])+'!</h1><p>Your order <b>#'+o.id+'</b> was placed. We will call you to confirm it before shipping.</p><div style="text-align:left">'+orderItems(o)+'</div><a class="btn o" href="#shop">Continue Shopping</a></div></div>'; };
