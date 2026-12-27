/* Reusable pieces of HTML: product card, page header, toast, order lines, login box */

function card(p){
  return '<div class="card"><a href="#product-'+p.id+'"><div class="im"><img src="img/'+p.img+'.jpg" alt="'+esc(p.n)+'" loading="lazy">'+(p.b?'<span class="badge">'+p.b+'</span>':'')+'</div></a><h3>'+esc(p.n)+'</h3><small>'+CATS[p.c]+'</small>'+(p.mo?'<div class="mo">Made to order</div>':'')+'<div class="pr">'+(p.old?'<span class="old">'+egp(p.old)+'</span>':'')+egp(p.p)+'</div><button class="btn sm" onclick="addQuick(\''+p.id+'\')">Add to Cart</button></div>';
}
function head(t,sub,cr){ return '<div class="band"><div class="w"><div class="crumb">'+cr+'</div><h1>'+t+'</h1><p>'+sub+'</p></div></div>'; }

function flash(m){ var d=document.createElement("div"); d.style.cssText="position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#393342;color:#fff;padding:10px 22px;border-radius:30px;z-index:9"; d.innerHTML=m; document.body.appendChild(d); setTimeout(function(){ d.remove(); },1600); }

function orderItems(o){ return o.items.map(function(i){ return '<div class="item"><img src="img/'+i.img+'.jpg" alt=""><div><b>'+esc(i.n)+'</b><br><small class="crumb">'+[i.col,i.size].filter(Boolean).join(" · ")+' · Qty '+i.q+'</small></div><div>'+egp(i.pr*i.q)+'</div></div>'; }).join("")+'<div class="row" style="margin-top:10px"><span>Shipping ('+o.city+')</span><span>'+egp(o.ship)+'</span></div><div class="row"><b>Total</b><b>'+egp(o.total)+'</b></div>'; }

function authBox(t,sub,body){ return '<div class="auth"><div class="box"><a href="#home"><img src="img/logo-emy-studio.jpg" alt="Emy Studio"></a><div class="serif" style="font-size:30px">Emy Studio</div><small>handmade in small batches</small><h1 style="font-size:42px;margin-top:26px">'+t+'</h1><p>'+sub+'</p>'+body+'</div></div>'; }
