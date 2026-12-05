// Counts visits and time on site. Add to every public page. The owner's own browser is skipped.
import {db,collection,addDoc,updateDoc,serverTimestamp} from './fb.js';
(async()=>{try{
  if(localStorage.getItem('mk_owner'))return;
  let v=localStorage.getItem('mk_vid');
  if(!v){v=(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2));localStorage.setItem('mk_vid',v)}
  const ref=await addDoc(collection(db,'visits'),{vid:v,page:location.pathname.slice(0,80),start:serverTimestamp(),duration:0});
  let acc=0,t0=document.hidden?0:Date.now(),last=0;
  function save(){
    if(t0){acc+=(Date.now()-t0)/1000;t0=document.hidden?0:Date.now()}else if(!document.hidden)t0=Date.now();
    const s=Math.min(7200,Math.floor(acc));
    if(s>last){last=s;updateDoc(ref,{duration:s}).catch(()=>{})}
  }
  document.addEventListener('visibilitychange',save);addEventListener('pagehide',save);setInterval(save,15000);
}catch(e){}})();
