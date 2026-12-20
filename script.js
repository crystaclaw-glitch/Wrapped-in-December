const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// salju
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// musik: taruh lagu di folder music/ (lagu.mp3), atau ganti src di <audio id="bgm"> pada index.html
const audio=$('#bgm');let mute=false;
function startMusic(){audio.volume=.5;audio.play().then(()=>document.body.classList.add('playing')).catch(()=>{})}
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone')&&!mute)audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');startMusic();document.body.classList.add('in');if(typeof onOpen=='function')onOpen()};
// percikan bintang
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
// titik ketuk di atas gambar (koordinat gambar 736x1308)
const HS={moon:[28,20,175,205],bell:[430,0,560,175],nut:[205,255,335,680],clock:[510,190,680,430],mush:[372,540,505,750],cat:[655,520,736,745],glass:[0,595,160,850],horse:[385,890,685,1140],house:[170,1045,340,1270]};
for(const k in HS){const[a,b,c,d]=HS[k],o=document.createElement('button');o.className='hs';o.dataset.k=k;o.setAttribute('aria-label',k);
 o.style.cssText=`left:${a/7.36}%;top:${b/13.08}%;width:${(c-a)/7.36}%;height:${(d-b)/13.08}%`;o.innerHTML='<i>✦</i>';$('#scene').append(o)}
const T={moon:["🌙","Selamat malam, Solasta","Semoga tidurmu nyenyak dan mimpimu manis. Bulan ini ikut nungguin kamu istirahat."],
bell:["🔔","Ting ting!","Ada yang kangen ngobrol sama kamu. Kapan-kapan kita ketemu ya."],
cat:["🐈","Meong.","Kucing ini pakai topi Santa dan sama sekali nggak malu. Selamat Natal, katanya."],
glass:["❄️","Bola kaca","Isinya salju dan harapan baik yang aku titipkan buat kamu."],
horse:["🐴","Kuda kayu","Semoga hatimu tetap seringan anak kecil yang bangun di pagi Natal."],
house:["🏠","Rumah mungil","Semoga rumahmu hangat, ramai, dan selalu ada yang nunggu kamu pulang."]};
const DOA=["Semoga rezekimu lancar dan hatimu tenang.","Semoga tahun depan lebih ramah sama kamu.","Semoga ada hal kecil yang bikin kamu senyum tiap hari.","Semoga kamu selalu dikelilingi orang yang tulus.","Semoga capekmu dibayar pelan-pelan.","Semoga impian yang kamu simpan diam-diam mulai kejadian."];
const SANTA=['moon','bell','mush','cat','glass','horse','house'];
let sa,tr,found,tm;
function hide(){sa=SANTA[Math.floor(Math.random()*SANTA.length)];tr=0;found=false;hud()}
function hud(){$('#hud').textContent=found?'🎅 Santa ketemu! 🎉':`🎅 cari Santa · ${tr} ketukan`}
function cd(){const n=new Date(),y=n.getFullYear();if(n.getMonth()==11&&n.getDate()==25)return'<div class="cd">Hari ini Natal!<br><small>selamat, Solasta 🎄</small></div>';
 let t=new Date(y,11,25),l='menuju Natal';if(n>t){t=new Date(y+1,0,1);l='menuju tahun baru'}
 let s=Math.floor((t-n)/1000);const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
 return`<div class="cd">${d} hari ${h} jam<br>${m} menit ${s%60} detik<br><small>${l}</small></div>`}
function open_(k){clearInterval(tm);let h;
 if(k=='nut')h=`<div class="em">💌</div><h2>Surat dari Pak Nutcracker</h2><p>Solasta,</p><p>Aku dititipin temanmu buat jagain surat ini. Katanya, dia bingung mau ngasih hadiah apa, jadi dia bikinin pohon ini aja.</p><p>Makasih ya udah jadi teman yang enak diajak ngobrol dan ngetawain hal receh bareng. Semoga Natal ini hangat, dan 2027 baik sama kamu.</p><p>Merry Christmas!<br>— temanmu</p>`;
 else if(k=='clock'){h=`<div class="em">⏰</div><h2>Tinggal berapa lama?</h2><div id="cdv">${cd()}</div>`;tm=setInterval(()=>{$('#cdv').innerHTML=cd()},1000)}
 else if(k=='mush')h=`<div class="em">🍄</div><h2>Jamur ajaib</h2><p id="doa">${DOA[Math.floor(Math.random()*DOA.length)]}</p><button class="again" onclick="$('#doa').textContent=DOA[Math.floor(Math.random()*DOA.length)]">doa lain</button>`;
 else h=`<div class="em">${T[k][0]}</div><h2>${T[k][1]}</h2><p>${T[k][2]}</p>`;
 if(k==sa&&!found){found=true;hud();h=`<div class="em">🎅</div><h2>Ketemu! Ho ho ho!</h2><p>Kamu nemuin Santa di ketukan ke-${tr}. Hebat banget, Solasta! Selamat Natal ya.</p><button class="again" onclick="hide();shut()">sembunyikan lagi</button>`}
 else if(!found)h+=`<p class="note">…Santa nggak ada di sini 🤫</p>`;
 $('#tc').innerHTML=h;$('#tag').classList.add('on');$('#ov').classList.add('on')}
function shut(){clearInterval(tm);$('#tag').classList.remove('on');$('#ov').classList.remove('on')}
$$('.hs').forEach(b=>b.onclick=e=>{if(!found)tr++;hud();burst(e.clientX,e.clientY);open_(b.dataset.k)});
$('#ov').onclick=$('#x').onclick=shut;hide();
