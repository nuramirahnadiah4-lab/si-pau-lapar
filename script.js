const $=s=>document.querySelector(s),pau=$('#pau'),say=$('#say'),foods=document.querySelectorAll('.food button');
const quotes=['Sikit-sikit usaha, lama-lama jadi juga.','Rehat bila penat, jangan berhenti terus.','Awak dah buat yang terbaik hari ini.','Perut kenyang, hati pun senang.','Langkah kecil tetap membawa awak ke depan.','Jaga diri awak macam awak jaga saya.','Tak apa perlahan, asalkan terus berjalan.'];
const yum=['Sedapnya!','Nyum nyum!','Lagi, lagi!','Terima kasih!'];
const pick=a=>a[Math.random()*a.length|0];
let full=0,last='',ac,on=true,n=0;
function show(){const fill=$('#fill');fill.style.width=full+'%';fill.setAttribute('aria-valuenow',full);pau.style.transform='scale('+(1+full/600)+')'}
foods.forEach(b=>b.onclick=()=>{
 full=Math.min(100,full+ +b.dataset.v);show();
 pau.classList.add('chew');setTimeout(()=>pau.classList.remove('chew'),300);
 if(full<100){say.textContent=pick(yum);return}
 last=pick(quotes.filter(q=>q!==last));
 say.textContent='Dah kenyang! “'+last+'”';
 pau.classList.add('full');foods.forEach(f=>f.disabled=true);$('#again').hidden=false;
});
function note(f,d,v,type){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const tune=[523,659,784,659,587,698,880,698,523,659,784,1047,988,784,587,0];
function start(){
 if(ac){ac.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();
 setInterval(()=>{if(!on||document.hidden)return;const f=tune[n++%tune.length];if(f)note(f,.3,.05,'triangle')},320);
}
function talk(text){
 if(!on||!window.speechSynthesis)return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text.replace(/[“”]/g,'')),vs=speechSynthesis.getVoices();
 const v=vs.find(x=>/^ms/i.test(x.lang))||vs.find(x=>/^id/i.test(x.lang));
 if(v)u.voice=v;u.lang=v?v.lang:'ms-MY';u.pitch=1.6;u.rate=.95;
 u.onstart=()=>pau.classList.add('talk');
 u.onend=u.onerror=()=>pau.classList.remove('talk');
 speechSynthesis.speak(u);
}
foods.forEach(b=>b.addEventListener('click',()=>{start();if(on&&ac){note(220,.12,.2,'square');setTimeout(()=>note(180,.12,.2,'square'),130)}talk(say.textContent)}));
$('#snd').onclick=()=>{
 if(!ac&&on){start();talk(say.textContent);return}
 on=!on;start();
 if(!on){window.speechSynthesis&&speechSynthesis.cancel();pau.classList.remove('talk')}
 $('#snd').textContent=on?'🔊 Bunyi hidup':'🔇 Bunyi mati';
};
$('#again').onclick=()=>{full=0;show();pau.classList.remove('full');foods.forEach(f=>f.disabled=false);$('#again').hidden=true;say.textContent='Dah lapar balik! Suapkan saya.';start();talk(say.textContent)};
