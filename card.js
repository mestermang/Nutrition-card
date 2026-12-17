(function(){
var css='.nc-r{padding:14px 12px 4px}.nc-h{display:flex;justify-content:space-between;align-items:center;white-space:nowrap}.nc-s{display:flex;align-items:center;gap:8px}.nc-l{font-size:17px;font-weight:500}.nc-n{font-size:22px;font-weight:500;font-variant-numeric:tabular-nums}.nc-u{font-size:12px;color:var(--text-muted);margin-right:3px}.nc-p{font-size:12px;padding:3px 9px;border-radius:999px;color:var(--text-secondary)}.nc-t{position:relative;height:30px;margin:10px 20px 0;direction:ltr}.nc-b{position:absolute;top:7px;left:0;right:0;height:3px;background:var(--border-strong);border-radius:2px}.nc-z{position:absolute;top:2px;height:13px;border-radius:7px;opacity:.35}.nc-d{position:absolute;top:0;width:17px;height:17px;border-radius:50%;transform:translateX(-50%);box-shadow:0 0 0 2px var(--surface-2)}.nc-k{position:absolute;top:19px;font-size:11px;color:var(--text-muted);transform:translateX(-50%)}';
var R=[['קלוריות','#4B80CB',1,1200,1500,2600,0],['חלבון','#9472C4',4,240,440,600,1],['פחמימות','#D6A13F',4,520,1000,1300,1],['שומן','#53A58F',9,405,765,1170,1],['סיבים','#BD7195',1,20,35,50,2]];
function pc(v,m){return Math.min(100,v/m*100).toFixed(1)+'%'}
function f(v){return Math.round(v).toLocaleString('en-US')}
window.card=function(D,V,id){
var el=document.getElementById(id||'c');
var h='<style>'+css+'</style><div style="font-size:18px;font-weight:500;margin:0 0 10px">סיכום יומי '+D+'</div><div style="border:0.5px solid var(--border);border-radius:16px;padding:8px">';
R.forEach(function(x,i){var nm=x[0],c=x[1],k=x[2],lo=x[3],hi=x[4],mx=x[5],t=x[6],g=V[i],v=g*k;
h+='<div class="nc-r"'+(i?'':' style="background:var(--bg-neutral);border-radius:12px"')+'><div class="nc-h"><span class="nc-s"><span class="nc-l">'+nm+'</span>'+(t?'<span class="nc-p" style="background:'+c+'26">'+f(g)+' ג׳</span>':'')+'</span>'+(t<2?'<span class="nc-n">'+f(v)+'<span class="nc-u">קק״ל</span></span>':'')+'</div><div class="nc-t"><div class="nc-b"></div><div class="nc-z" style="left:'+pc(lo,mx)+';width:'+pc(hi-lo,mx)+';background:'+c+'"></div><div class="nc-d" style="left:'+pc(v,mx)+';background:'+c+'"></div><div class="nc-k" style="left:'+pc(lo,mx)+'">'+lo+'</div><div class="nc-k" style="left:'+pc(hi,mx)+'">'+hi+'</div></div></div>';});
el.dir='rtl';el.innerHTML=h+'</div>';
};
})();
