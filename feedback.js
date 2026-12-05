// Builds the "Customer feedback" section inside <section id="feedback"></section>
import {db,collection,getDocs,addDoc,serverTimestamp} from './fb.js';
const root=document.getElementById('feedback');
if(root){
document.head.insertAdjacentHTML('beforeend','<style>'+
'.fb{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px;align-items:start}'+
'.fb-list{max-height:560px;overflow-y:auto;display:grid;gap:12px;padding:4px 6px 4px 0}'+
'.rv{background:var(--card);border-left:6px solid var(--yellow);border-radius:20px;padding:16px 20px}'+
'.rv-h{display:flex;align-items:center;gap:12px}'+
'.rv-a{width:38px;height:38px;border-radius:50%;background:var(--yellow);color:#fff;display:grid;place-items:center;font:800 16px "Unbounded",sans-serif}'+
'.rv b{font-family:"Unbounded",sans-serif;font-size:15px;display:block}'+
'.rv p{margin:10px 0 0;font-size:16px}'+
'.st{color:var(--yellow);letter-spacing:2px;font-size:15px}'+
'.fb-form{grid-template-columns:1fr;max-width:none;margin-top:0;background:var(--card);border-radius:26px;border-top:6px solid var(--yellow);padding:26px}'+
'.fb-form h3{font-size:22px}'+
'.pick button{background:none;border:0;font-size:36px;line-height:1;cursor:pointer;color:#c9c2b3;padding:0 2px}'+
'.pick button.on{color:var(--yellow)}'+
'@media (max-width:900px){.fb{grid-template-columns:1fr}}'+
'</style>');
root.innerHTML='<div class="wrap"><h2>What our customers say</h2><p class="lead">Worked with us? Tell us how it went.</p><div class="fb">'+
'<div class="fb-list" id="fbList"><p class="note">Loading…</p></div>'+
'<form class="form fb-form" id="fbForm"><h3>Share your feedback</h3>'+
'<div><label for="fbn">Name</label><input id="fbn" required maxlength="80" autocomplete="name"></div>'+
'<div><label for="fbe">Email (not shown on the website)</label><input id="fbe" type="email" required maxlength="120" autocomplete="email"></div>'+
'<div><label>Star rating</label><div class="pick" id="fbs"></div></div>'+
'<div><label for="fbm">Your feedback</label><textarea id="fbm" required maxlength="500"></textarea></div>'+
'<div><button class="btn" id="fbb" type="submit">Send feedback</button><p class="msg" id="fbmsg" role="status"></p></div></form></div></div>';
var $=function(i){return document.getElementById(i)},rate=0;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function paint(){$('fbs').innerHTML=[1,2,3,4,5].map(function(n){return '<button type="button" aria-label="'+n+' star" data-n="'+n+'" class="'+(n<=rate?'on':'')+'">★</button>'}).join('')}
paint();$('fbs').onclick=function(e){var b=e.target.closest('button');if(b){rate=+b.dataset.n;paint()}};
$('fbForm').onsubmit=async function(e){
  e.preventDefault();
  if(!rate){$('fbmsg').textContent='Please choose a star rating.';return}
  $('fbb').disabled=true;$('fbmsg').textContent='Sending…';
  try{
    await addDoc(collection(db,'feedback'),{name:$('fbn').value.trim(),email:$('fbe').value.trim(),rating:rate,message:$('fbm').value.trim(),createdAt:serverTimestamp()});
    e.target.reset();rate=0;paint();$('fbmsg').textContent='Thank you! Your feedback was sent. It appears here after we review it.';
  }catch(err){$('fbmsg').textContent='Could not send. Please try again.'}
  $('fbb').disabled=false;
};
getDocs(collection(db,'reviews')).then(function(s){
  var a=s.docs.map(function(d){return d.data()}).sort(function(x,y){return ((y.createdAt&&y.createdAt.seconds)||0)-((x.createdAt&&x.createdAt.seconds)||0)}).slice(0,20);
  $('fbList').innerHTML=a.length?a.map(function(r){return '<div class="rv"><div class="rv-h"><span class="rv-a">'+esc((r.name||'?').charAt(0).toUpperCase())+'</span><div><b>'+esc(r.name)+'</b><span class="st">'+'★'.repeat(r.rating|0)+'</span></div></div><p>“'+esc(r.message)+'”</p></div>'}).join(''):'<p class="note">Be the first to share your feedback.</p>';
}).catch(function(){$('fbList').innerHTML='<p class="note">Reviews will appear here soon.</p>'});
}
