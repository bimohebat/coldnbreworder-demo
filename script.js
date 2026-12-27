(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=v=>Math.max(0,Math.min(1,v)), seg=(p,a,b)=>clamp((p-a)/(b-a));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, mix=(a,b,t)=>a+(b-a)*t;

/* menu navbar */
const burger=$('.burger'), menu=$('.menu');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Tutup menu':'Buka menu')};
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);$('.cart').classList.remove('open')}});

/* intro: logo splash menyatu dengan logo di video */
const video=$('#vid'), splash=$('.splash'), screen=$('.screen');
const place=()=>{const r=screen.getBoundingClientRect();Object.assign($('.splash .logo').style,{left:r.left+r.width*.2656+'px',top:r.top+r.height*.2843+'px',width:r.width*.4682+'px'})};
const start=()=>{try{video.currentTime=1.8}catch(e){}video.play().catch(()=>{});splash.classList.add('done')};
if(reduce||scrollY>50){splash.classList.add('done');reduce?0:video.play().catch(()=>{})}
else{place();addEventListener('resize',place);setTimeout(start,2100)}
splash.onclick=start;

/* hero menyatu: warna halaman mengikuti latar video */
const COLORS='f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d 21140d f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 e7c492 f0e5d8 efe5d7 f3ebdf f3ebdf f2e8dc f0e5d9 f3ebdf f2eade efe5d9 f2e9de f0e8dc f0e5d8 f2eade f3ebdf f3ebdf f3ebdf f2eade f2e9de f3ebdf f3ebde f2eade f2eade f3eade f2eade f3ebdf f3ebdf f3ebdf f2e9de f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f3ebdf f2e9dc f3ebdf f3ebdf f1e7db f0e6d8 f0e7da'.split(' '), hero=$('.hero');
let prev='';
const paint=()=>{const c=COLORS[Math.min(COLORS.length-1,video.currentTime*10|0)];if(c===prev)return;prev=c;
 hero.style.setProperty('--bg','#'+c);
 const n=parseInt(c,16);hero.classList.toggle('dark',((n>>16)*.3+(n>>8&255)*.6+(n&255)*.1)<120)};

/* adegan box */
const story=$('.story'), stage=$('.stage'), cap=$('.caption'), hint=$('.hint'), boxwrap=$('.boxwrap');
const flaps=[$('.flap.a'),$('.flap.z')], melt=$('.melt'), drips=$$('.drip'), pour=$('.pour'), items=$$('.item');
/* posisi akhir [x,y] relatif terhadap layar */
const wide=[[-.33,-.14],[0,-.22],[.33,-.15],[-.36,.14],[.23,.06],[.37,.19],[-.19,-.02],[.15,-.25]];
const tall=[[-.29,-.17],[0,-.21],[.3,-.16],[-.31,-.01],[.31,.01],[.3,.34],[-.3,.33],[.13,-.3]];
let cur=reduce?.7:0;
function render(p){
 const W=stage.clientWidth,H=stage.clientHeight,pos=W>H?wide:tall;
 const open=ease(seg(p,.05,.22));
 flaps[0].style.transform=`rotateY(${-228*open}deg)`;
 flaps[1].style.transform=`rotateY(${228*open}deg)`;
 const shake=Math.sin(p*420)*3*seg(p,0,.03)*(1-seg(p,.06,.1));
 const gone=ease(seg(p,.56,.68));
 boxwrap.style.transform=`translateY(${gone*H*.4}px) rotate(${shake}deg) scale(${1-gone*.4})`;
 boxwrap.style.opacity=reduce?.0:1-gone;
 const join=ease(seg(p,.52,.67));
 items.forEach((el,i)=>{
  const out=ease(seg(p,.19+i*.025,.33+i*.025));
  const sx=0,sy=H*.13;
  let x=mix(sx,pos[i][0]*W,out), y=mix(sy,pos[i][1]*H+H*.03,out)-Math.sin(out*Math.PI)*H*.12;
  x=mix(x,0,join); y=mix(y,0,join);
  const s=mix(.25,1,out)*mix(1,.15,join), rot=mix(-40+i*11,0,out)+join*200;
  el.style.opacity=clamp(out*4)*(1-seg(p,.63,.68));
  el.style.transform=`translate(${W/2+x}px,${H/2+y}px) translate(-50%,-50%) rotate(${rot}deg) scale(${s})`;
 });
 const show=ease(seg(p,.63,.73));
 melt.style.opacity=show;
 melt.style.transform=`scale(${mix(.4,1,show)+Math.sin(show*Math.PI)*.12})`;
 const m=seg(p,.75,.93);
 drips.forEach(d=>{const t=ease(clamp(m*1.5-+d.dataset.d));const y=+d.dataset.y,h=+d.dataset.len*t;
  d.setAttribute('d',t?`M${d.dataset.x-3} ${y-3}h6v${h}a${3+t} ${3+t} 0 1 1 -6 0z`:'')});
 pour.style.transform=reduce?'':`translateY(${mix(-101,0,ease(seg(p,.84,1)))}%)`;
 cap.style.opacity=1-seg(p,.55,.62);
 cap.textContent=p<.2?'Satu box, penuh rasa.':'Seluruh sajian, siap untuk Anda.';
 hint.style.opacity=1-seg(p,.8,.86);
}
const loop=t=>{
 paint();
 if(!reduce){const r=story.getBoundingClientRect();
  const target=clamp(-r.top/(r.height-stage.clientHeight));
  cur+=(target-cur)*.11; if(Math.abs(target-cur)<.0004)cur=target;
  if(r.bottom>0&&r.top<innerHeight)render(cur);}
 requestAnimationFrame(loop)};
render(cur); requestAnimationFrame(loop);
if(reduce)addEventListener('resize',()=>render(cur));

/* ===== pemesanan ===== */
const A='assets/';
/* Menu dan harga di bawah ini CONTOH: ganti sesuai daftar resmi */
const MENU=[
 ['k1','kopi','Classic Cold Brew','Seduhan dingin 16 jam, halus dan bersih.',22000,['cup'],'#C98442'],
 ['k2','kopi','Cold Brew Latte','Cold brew berpadu susu segar yang lembut.',28000,['cup'],'#E5C396'],
 ['k3','kopi','Brown Sugar Cold Brew','Manis gula aren dengan aroma karamel.',30000,['cup'],'#532C19'],
 ['k4','kopi','Cold Brew Botol 500 ml','Konsentrat siap saji untuk di rumah.',65000,['bottle'],'#C98442'],
 ['m1','makanan','Butter Croissant','Berlapis, renyah, dan harum mentega.',24000,['croissant'],'#532C19'],
 ['m2','makanan','Choco Sprinkle Donut','Donat empuk berlapis cokelat.',18000,['donut'],'#E5C396'],
 ['m3','makanan','Club Sandwich','Roti isi sayur segar, keju, dan daging.',35000,['sandwich'],'#C98442'],
 ['m4','makanan','Choco Chip Cookie','Renyah di tepi, lembut di tengah.',15000,['cookie'],'#532C19'],
 ['b1','box','Box Pagi','1 Classic Cold Brew dan 1 Croissant.',42000,['cup','croissant'],'#E5C396'],
 ['b2','box','Box Berbagi','Botol 500 ml, 2 Donut, dan 2 Cookie.',119000,['bottle','donut','cookie'],'#C98442']
];
const rp=n=>'Rp'+n.toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cat='all', mode='Bawa pulang', cart=[];
try{cart=JSON.parse(localStorage.getItem('cnb-cart'))||[]}catch(e){}
function drawMenu(){
 const q=$('#q').value.trim().toLowerCase();
 const list=MENU.filter(m=>(cat==='all'||m[1]===cat)&&m[2].toLowerCase().includes(q));
 $('.grid').innerHTML=list.map(([id,,n,d,pr,im,tone])=>`<article class="card"><div class="art${im.length>1?' set':''}" style="--tone:${tone}">${im.map(i=>`<img src="${A+i}.png" alt="">`).join('')}</div><h3>${n}</h3><p>${d}</p><div class="buy"><span>${rp(pr)}</span><button class="pill" data-add="${id}" aria-label="Tambah ${n}">Tambah</button></div></article>`).join('')||'<p class="empty">Menu tidak ditemukan. Silakan gunakan kata kunci lain.</p>';
}
function drawCart(){
 const total=cart.reduce((s,l)=>s+l.price*l.q,0), count=cart.reduce((s,l)=>s+l.q,0);
 $('#lines').innerHTML=cart.map((l,i)=>`<div class="line"><div><b>${esc(l.name)}</b><small>${esc(l.opt)}</small><div class="qty"><button data-q="${i}" data-v="-1" aria-label="Kurangi">−</button>${l.q}<button data-q="${i}" data-v="1" aria-label="Tambah jumlah">+</button></div></div><b>${rp(l.price*l.q)}</b></div>`).join('')||'<p class="note">Keranjang Anda masih kosong. Silakan pilih menu.</p>';
 $('#total').textContent=rp(total); $('#checkout').disabled=!count;
 const b=$('.cartbar'); b.classList.toggle('show',count>0); b.innerHTML=`<span>Lihat keranjang (${count})</span><span>${rp(total)}</span>`;
 try{localStorage.setItem('cnb-cart',JSON.stringify(cart))}catch(e){}
}
function add(id,name,price,opt){const key=id+opt;const l=cart.find(x=>x.key===key);l?l.q++:cart.push({key,name,price,opt,q:1});drawCart()}

$('.tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.cat;$$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawMenu()};
$('#q').oninput=drawMenu;
$('.mode').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.textContent;$$('.mode button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
const opt=$('#opt'), co=$('#co'), pay=$('#pay');
let pick;
$('.grid').onclick=e=>{const b=e.target.closest('[data-add]');if(!b)return;
 pick=MENU.find(m=>m[0]===b.dataset.add);
 if(pick[1]!=='kopi'||pick[0]==='k4'){add(pick[0],pick[2],pick[4],'');b.textContent='Ditambahkan';setTimeout(()=>b.textContent='Tambah',900);return}
 $('#opt h3').textContent=pick[2];$('#opt form').reset();opt.showModal()};
$('#opt form').onsubmit=e=>{if(e.submitter.value!=='ok')return;const f=new FormData(e.target);
 add(pick[0],pick[2],pick[4]+(f.get('size')==='Large'?6000:0),[f.get('size'),f.get('sugar'),f.get('ice')].join(', '))};
$('#lines').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=+b.dataset.q;cart[i].q+=+b.dataset.v;if(cart[i].q<1)cart.splice(i,1);drawCart()};
$('.cartbar').onclick=()=>$('.cart').classList.add('open');
$('.cart .close').onclick=()=>$('.cart').classList.remove('open');
$('#checkout').onclick=()=>{$('.cart').classList.remove('open');$('#sum').textContent=`${mode}, total ${$('#total').textContent}`;co.showModal()};
const form=$('#co form');
form.onchange=()=>$('#banks').hidden=new FormData(form).get('bayar')!=='Transfer bank';

/* Nomor rekening CONTOH: ganti dengan rekening resmi sebelum dipakai */
const REK={BCA:'0000 1111 01',BSI:'0000 2222 02',Mandiri:'0000 3333 03',BNI:'0000 4444 04',BRI:'0000 5555 05'};
let order, step, timer, later, opened=0, audio;
const show=s=>{step=s;$$('#pay section').forEach(x=>x.hidden=x.dataset.step!==s);pay.scrollTop=0};
const stop=()=>{clearInterval(timer);clearTimeout(later);if(window.speechSynthesis)speechSynthesis.cancel()};
function startPay(){
 stop();
 const q=order.bayar==='QRIS', end=Date.now()+3e5;
 $('#paytitle').textContent=q?'Bayar dengan QRIS':'Transfer bank '+order.bank;
 $('#amount').textContent=order.total;
 $('#qris').hidden=!q;$('#va').hidden=q;
 $('#bankname').textContent=order.bank;$('#rek').textContent=REK[order.bank];$('#copy').textContent='Salin nomor';
 const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));
  $('#timer').textContent=`${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  if(!s){clearInterval(timer);show('habis')}};
 show('bayar');tick();timer=setInterval(tick,500);opened=Date.now();
 if(!pay.open)pay.showModal();
}
function paid(){
 stop();show('sukses');
 $$('#pay .code').forEach(e=>e.textContent=order.code);
 $('#detail').innerHTML=order.lines+`<div class="total"><span>Lunas</span><span>${order.total}</span></div>`;
 cart=[];drawCart();form.reset();$('#banks').hidden=true;
 later=setTimeout(()=>{show('tunggu');later=setTimeout(call,9000)},2800); /* demo: dipanggil setelah 9 detik */
}
function ding(){
 if(!audio)return;
 [880,660,880].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.35;
  o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.5)});
}
function call(){
 const text=`Pesanan atas nama ${order.nama} sudah siap.`;
 $('#calltext').textContent=text;
 $('#callsub').textContent=order.mode==='Bawa pulang'?'Silakan ambil pesanan Anda di konter. Terima kasih.':'Silakan ambil pesanan Anda di konter, lalu selamat menikmati.';
 show('panggil');ding();
 if(navigator.vibrate)navigator.vibrate([300,150,300]);
 if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(`${text} Silakan menuju konter.`);u.lang='id-ID';u.rate=.95;setTimeout(()=>speechSynthesis.speak(u),1100)}
}
form.onsubmit=e=>{if(e.submitter.value!=='ok')return;const f=new FormData(form);
 try{audio=audio||new AudioContext();audio.resume()}catch(x){}
 order={nama:f.get('nama').trim(),bayar:f.get('bayar'),bank:f.get('bank'),mode,total:$('#total').textContent,
  code:'CNB-'+Math.floor(1000+Math.random()*9000),
  lines:cart.map(l=>`<div class="line"><span>${l.q} × ${esc(l.name)}<small>${esc(l.opt)}</small></span><b>${rp(l.price*l.q)}</b></div>`).join('')};
 setTimeout(startPay)};
/* demo: klik di mana saja (selain tombol salin dan batal) = pembayaran berhasil */
addEventListener('click',e=>{if(!pay.open||step!=='bayar'||Date.now()-opened<700||e.target.closest('#copy,#cancel'))return;paid()});
$('#copy').onclick=()=>{const done=t=>$('#copy').textContent=t;navigator.clipboard?navigator.clipboard.writeText($('#rek').textContent.replace(/ /g,'')).then(()=>done('Tersalin'),()=>done('Salin manual')):done('Salin manual')};
$('#cancel').onclick=$('#finish').onclick=()=>pay.close();
$('#retry').onclick=e=>{e.stopPropagation();startPay()};
$('#recall').onclick=call;
pay.addEventListener('close',stop);
pay.addEventListener('cancel',e=>{if(step==='sukses'||step==='tunggu')e.preventDefault()});
drawMenu();drawCart();
})();
