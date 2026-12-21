const luckyPhoto='assets/photos/lucky.jpeg', voices=[]
const main=document.querySelector('main'), modal=document.querySelector('dialog')
const names=['Le fotografie','Il nostro album','L’albero dei ricordi','Per te, Ada','Il viaggio di Mimmo','I giochi di famiglia','Gli auguri']
const rooms=['wall','album','tree','ada','journey','puzzle','wish']
const photos=[
 ['wedding-mimmo-ada','Gerace, 8 dicembre 1988. In questa foto ci siete già tutti e due. Noi eravamo ancora un desiderio.'],
 ['onomastico-1993-ada-mimmo','L’onomastico del 1993. Quanto ci piace ritrovarci a quella tavola!'],
 ['childhood-ada-boys','Mamma, eccoci qui, tutti e due stretti a te.'],
 ['childhood-mimmo-boys','Babbo, sulle tue gambe c’era posto per tutti e due.'],
 ['duccio-tricycle','Duccio sul triciclo. Ve lo ricordate così piccolo?'],
 ['duccio-laurea','La laurea di Duccio. Anche Boris è venuto a festeggiare alla stazione!'],
 ['christmas-family-boris','Kika, Giuseppe e Boris. Anche lui voleva gli auguri!'],
 ['caterina-birthday-family','Una torta per Caty, la nostra Stella.'],
 ['ada-caterina','Ada, è proprio così che si sta bene. In braccio a te.'],
 ['wedding','Nonno Mimmo, da quassù si vede benissimo!'],
 ['mimmo-kiko','Caty e Kiko. Vi ricordate quando eravamo noi due i piccoli di casa?'],
 ['kids-eating','Caty e Kiko. A merenda si fa sul serio!'],
 ['childhood-brothers','Giuseppe e Duccio. Da quel seggiolone ne abbiamo fatta di strada!'],
 ['birthday-71','I tuoi 71 anni, babbo. Che bello poter spegnere le candeline tutti insieme!'],
 ['battesimo-caterina','Il battesimo di Caterina. La famiglia si allarga ancora.'],
 ['family-boris-astro-outside','Voi due con Kiko, Boris e Astro. Anche fuori, siete casa.']
]
const src=i=>'assets/photos/'+photos[i][0]+'.webp'
const img=i=>`<img src="${src(i)}" alt="${photos[i][1]}">`
const art=f=>`<img src="assets/art/${f}" alt="">`
const photo=(i,label='Ingrandisci ＋')=>`<button class="print" data-photo="${i}">${img(i)}<small>${label}</small></button>`
const link=(i,label=names[i])=>`<button data-room="${rooms[i]}">${label} →</button>`
const intro=()=>`<button id="start"><span class="words"><small>✦　 Natale in casa Milano　 ✦</small><span class="script">Buon Natale</span><strong>Ada e Mimmo</strong><span class="flourish">✧</span><span>Da due a tutti noi.<br>Un regalo da scartare insieme.</span><b>Apri il pacco　→</b></span><span class="still"><span class="instant">${img(13)}</span><span class="gift">${art('pacco-regalo-mini.png').repeat(3)}</span></span></button>`
const objects=[[15,21,0,0],[22,88,7,100],[87,33,100,6],[15,55,0,55],[86,69,100,75],[56,88,58,100],[83,90,100,100]]
const room=()=>`<section class="house"><h1>Questa è la casa che avete costruito.</h1><p>Toccate un ricordo a piacere o cominciate dalle fotografie.</p><nav aria-label="La casa dei ricordi">${objects.map(([x,y,u,v],i)=>`<button data-room="${rooms[i]}" style="--x:${x}%;--y:${y}%;--u:${u}%;--v:${v}%"><span>${names[i]} →</span></button>`).join('')}</nav></section>`
const spreads=[
 [[0,'A Gerace vi siete detti sì. Era l’8 dicembre 1988.'],[1,'1993. Il piccolo Giuseppe, il vostro Giu, è già a tavola con voi.']],
 [[3,'Babbo e i suoi due ragazzi. Per Duccio, Giuseppe sarà sempre Peppe.'],[4,'Armando Vincenzo sul triciclo. Chi avrebbe detto che il nostro Duccio sarebbe diventato oculista?']],
 [[6,'Giuseppe, Federica e Boris. Per voi, Kika è ormai di casa.'],[14,'Al battesimo di Caterina, che gioia avervi accanto!']],
 [[7,'Caty chiama Giuseppe «babbo», «babbu» e «babbo JJ». E Duccio? Zio Dudù!'],[11,'Caty e il piccolo Domenico Sirio. Per noi Kiko, squalotto o pasqualotto.']]
]
let page=0
function album(){
 return `<div class="book">${spreads[page].map(([i,t])=>`<article>${photo(i)}<p>${t}</p></article>`).join('')}</div><div class="controls"><button data-step="-1" ${page?'':'disabled'}>← Indietro</button><span>Pagina ${page+1} di ${spreads.length}</span><button data-step="1" ${page===spreads.length-1?'disabled':''}>Avanti →</button></div>`
}
const stops=[
 ['Ardore Marina',63,81,27,84,'Mimmo, qui sei nato il 1° agosto 1955. Domenico Milano per l’anagrafe, «nonno Mimmo» e «nonno ovetto» per i nipoti.'],
 ['Locri',64,79,84,66,'Ada, il 26 agosto 1960 sei nata a pochi chilometri da Mimmo, sulla stessa costa.'],
 ['Gerace',63,77,29,60,'L’8 dicembre 1988 vi siete sposati qui. È da quel sì che siamo arrivati tutti noi.'],
 ['Firenze',40,19,21,24,'Babbo, il lavoro da ferroviere ti ha portato prima a Firenze. La prima fermata toscana, ancora prima di mettere su casa a Figline.'],
 ['Figline Valdarno',43,25,72,29,'Poi vi siete stabiliti a Figline Valdarno. Qui siamo nati noi, Giuseppe il 31 maggio 1991 e Duccio il 26 febbraio 1997.']
]
function journey(){
 return `<div class="duet"><div><div class="map">${art('mappa-viaggio-natalizia.webp')}<svg viewBox="0 0 700 394">${stops.map(([,x,y,a,b])=>`<path d="M${7*a} ${3.94*b} L${7*x} ${3.94*y}" stroke="#712117" stroke-width="2"/><circle cx="${7*x}" cy="${3.94*y}" r="5" fill="#932518" stroke="white"/>`).join('')}</svg><span class="train" aria-hidden="true">🚂</span>${stops.map(([n,,,a,b],i)=>`<button style="left:${a}%;top:${b}%" data-place="${i}">${i+1} · ${n}</button>`).join('')}</div><p>Toccate un luogo per leggere la sua storia.</p></div><article><div id="stop" aria-live="polite"></div><p>E quando chiami Kiko «Montalbano» o «Giudice Foti», sembra quasi che voglia risponderti con il suo motto «Mangio, bevo e me ne fotto».</p><p>Babbo, dopo i treni ci sono i tuoi attrezzi, il fai-da-te, la cucina e un po’ di televisione. Ma a Natale, quando prepari il presepe, ci fai tornare piccoli.</p></article></div>`
}
function place(i){
 ride(i)
 main.querySelectorAll('[data-place]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.querySelector('#stop').innerHTML=`<h2>${stops[i][0]}</h2>${stops[i][5]}`
}
const subjects=[[12,'Giuseppe e Duccio',1172/1600],[0,'Le nozze a Gerace',1040/1030],[4,'Duccio sul triciclo',1206/1596],[5,'La laurea di Duccio',4/3],[6,'Natale con Boris',.75],[10,'Caty e Kiko',4/3],[7,'La torta di Caty',.75],[13,'I 71 anni di Mimmo',1200/1599]]
const matches=new Map()
let subject=0,size=3,tiles,selected,moves
function board(){
 const won=tiles.every((t,i)=>t===i)
 const [id,title,ratio]=subjects[subject]
 const grid=main.querySelector('.board')
 matches.set(subject+'-'+size,{tiles,moves})
 grid.style.setProperty('--count',size)
 grid.style.setProperty('--ratio',ratio)
 grid.style.setProperty('--picture','url("'+src(id)+'")')
 grid.innerHTML=won?img(id):tiles.map((t,i)=>`<button aria-label="Tessera ${i+1}" aria-pressed="${selected===i}" data-tile="${i}" style="background-position:${t%size*100/(size-1)}% ${Math.floor(t/size)*100/(size-1)}%"></button>`).join('')
 main.querySelector('#moves').textContent='Mosse: '+moves+(won?' · Bravissimi! '+title+' è di nuovo in cornice.':'')
 main.querySelector('#reference').dataset.photo=id
 main.querySelector('#nextPicture').hidden=!won
}
const views=[
 ()=>`<p>Toccate una cornice per guardare da vicino.</p><div class="wall">${[0,1,5,14,7,15].map(i=>photo(i)).join('')}</div><article class="then"><h2>Ieri e oggi</h2><div class="pair">${photo(12,'Giuseppe e Duccio ＋')}${photo(10,'Caty e Kiko ＋')}</div><p>Prima tenevate in braccio noi. Oggi tenete in braccio i nostri figli.</p></article>`,
 ()=>'<div id="pages">'+album()+'</div>',
 ()=>`<p>Toccate una pallina per scoprire un ricordo.</p><div class="tree">${art('albero.png')}${[6,8,9,10,11,15].map((i,j)=>photo(i,['Natale','Ada','Mimmo','I fratelli','Merenda','Insieme'][j]+' ＋')).join('')}<button id="lucky">★ Lucky ＋</button></div>`,
 ()=>`<div class="duet"><div class="pair">${photo(2)}${photo(8)}</div><article><h2>Cara mamma,</h2>quando dici «amore di nonna» a Caterina, nella tua voce riconosciamo quella di quando eravamo piccoli noi. E basta guardare come tieni Kiko per capire che quel posto in braccio a te è ancora lì.<p>Tra un talk show del pomeriggio e un’indagine in televisione, c’è sempre una carezza anche per Boris e Astro. Con te ogni animale trova casa.</p>Grazie per la dolcezza con cui ci tieni tutti insieme, anche adesso che siamo diventati così tanti.</article></div>`,
 journey,
 ()=>'<div id="play"></div>',
 ()=>`<div class="ending"><div class="years">${img(0)}${img(13)}</div><article class="letter"><h2>Cari mamma e babbo,</h2>${['L’8 dicembre 1988 eravate in due.','Non potevate sapere quanta vita sarebbe nata da quel giorno.','Quante risate, quanti sacrifici, quanti abbracci.','Oggi, quando ci guardate tutti insieme, ricordatevi una cosa.','<strong>Tutto questo siete voi.</strong>','Grazie per la casa che ci avete dato. Vi vogliamo bene.','<em>Buon Natale, Ada e Mimmo!</em>','Giuseppe, Federica, Duccio, Caterina e Kiko'].map((t,j)=>`<p style="--delay:${1+j*1.65}s">${t}</p>`).join('')}</article></div><button id="skip">Leggete subito tutto</button>`
]
function reset(resume=false){
 const saved=resume&&matches.get(subject+'-'+size)
 selected=null
 if(saved){tiles=saved.tiles;moves=saved.moves}
 else{
  const ordered=Array.from({length:size*size},(_,i)=>i)
  do{tiles=shuffle(ordered)}while(tiles.every((t,i)=>t===i))
  moves=0
 }
 board()
}
function show(k){
 const i=rooms.indexOf(k)
 page=0;lastStop=null
 main.className=k
 main.innerHTML=k==='intro'?intro():k==='room'?room():`<header><button class="back">← Torna alla stanza</button></header><h1>${names[i]}</h1>${views[i]()}<footer>${i<6?link(i+1):'<button class="back">Vi vogliamo bene. Riapriamo i ricordi?</button>'}</footer>`
 if(i===4)place(0)
 if(i===5)play(0)
 if(k!=='intro')main.insertAdjacentHTML('afterbegin','<button id="sound"></button>')
 if(voices.length&&(k==='ada'||k==='wish')){
  const track=voices[k==='ada'?0:1]
  if(track){
   const player=document.createElement('audio')
   player.controls=true;player.src=track;player.style.maxWidth='100%'
   player.onplay=()=>{if(playing)music()}
   main.querySelector('article').append(document.createElement('br'),k==='ada'?'Una voce per te':'Ascoltate i nostri auguri',document.createElement('br'),player)
  }
 }
 soundLabel()
 main.focus();scrollTo(0,0)
}
main.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(b.id==='start'){music();b.disabled=true;b.classList.add('open');setTimeout(()=>show('room'),matchMedia('(prefers-reduced-motion: reduce)').matches?0:2100)}
 if(b.matches('.back'))show('room')
 if(d.room){chime();show(d.room)}
 if(b.id==='sound')music()
 if(b.id==='skip'){main.classList.add('finished');b.hidden=true}
 if(b.id==='lucky'){
  const picture=modal.querySelector('img')
  picture.hidden=!luckyPhoto
  picture.alt='Giuseppe con Lucky in primo piano';picture.src=luckyPhoto
  modal.querySelector('p').textContent='★ Lucky · 2009–2019. Vi ricordate come cercava sempre di starvi appiccicato? Per lui, il nostro piccolo mangione, teniamo accesa la stella più alta.'
  modal.showModal()
 }
 if(d.photo){modal.querySelector('img').alt='';modal.querySelector('img').hidden=false;modal.querySelector('img').src=src(d.photo);modal.querySelector('p').textContent=photos[d.photo][1];modal.showModal()}
 if(d.step){rustle(.36,.09);page+=Number(d.step);document.querySelector('#pages').innerHTML=album()}
 if(d.place)place(+d.place)
 if('reset'in d)reset()
 if(d.tile){
  const i=+d.tile
  if(selected===null)selected=i
  else{
   if(i!==selected){[tiles[i],tiles[selected]]=[tiles[selected],tiles[i]];moves++}
   selected=null
  }
  board()
  const tile=main.querySelectorAll('[data-tile]')[i]
  if(tile)tile.focus({preventScroll:true})
  else{chime();main.querySelector('#nextPicture').focus({preventScroll:true})}
 }
}
let lastStop=null
function ride(i){
 const train=main.querySelector('.train')
 const path=[[63,81],[64,79],[63,77],[66,72],[67,66],[62,54],[62,49],[52,45],[49,39],[46,33],[43,25],[40,19],[43,25]]
 const indexes=[0,1,2,11,12]
 let a=indexes[lastStop??0],b=indexes[i]
 const frames=path.slice(Math.min(a,b),Math.max(a,b)+1).map(([x,y])=>({left:x+'%',top:y+'%'}))
 if(a>b)frames.reverse()
 Object.assign(train.style,frames.at(-1))
 if(a!==b&&!matchMedia('(prefers-reduced-motion: reduce)').matches)train.animate(frames,{duration:Math.max(650,frames.length*250),easing:'ease-in-out'})
 lastStop=i
}
let audio,out,beat=0,playing=false,timer
function soundLabel(){
 const button=main.querySelector('#sound')
 if(button)button.textContent=playing?'♫ Silenzio':'♫ Musica'
}
function note(freq,delay,volume,length){
 if(!playing)return
 const start=audio.currentTime+delay
 for(const [multiple,level] of [[1,1],[2,.26],[3,.08]]){
  const osc=audio.createOscillator(),gain=audio.createGain()
  osc.frequency.value=freq*multiple
  gain.gain.setValueAtTime(0,start)
  gain.gain.linearRampToValueAtTime(volume*level,start+.014)
  gain.gain.exponentialRampToValueAtTime(.00001,start+length/multiple)
  osc.connect(gain).connect(out);osc.start(start);osc.stop(start+length)
 }
}
function rustle(seconds,volume){
 if(!playing)return
 const n=audio.createBuffer(1,Math.floor(audio.sampleRate*seconds),audio.sampleRate)
 const data=n.getChannelData(0)
 let prev=0
 for(let j=0;j<data.length;j++){
  prev=.78*prev+.22*(Math.random()*2-1)
  data[j]=prev*volume*Math.sin(Math.PI*j/data.length)
 }
 const source=audio.createBufferSource();source.buffer=n;source.connect(out);source.start()
}
function chime(){[784,988,1175].forEach((f,j)=>note(f,j*.14,.028,1.8))}
function measure(){
 const chords=[[48,55,64],[43,55,62],[45,52,60],[41,53,60],[48,55,64],[40,52,59],[41,53,60],[43,50,59]]
 const tune=[[76,74,72],[71,0,67],[69,72,76],[77,0,76],[74,72,67],[71,0,67],[69,65,69],[71,74,0]]
 const hz=n=>440*2**((n-69)/12)
 const k=beat++%8
 chords[k].forEach((n,j)=>note(hz(n),j*.66,.065,2.7))
 tune[k].forEach((n,j)=>{if(n)note(hz(n),j*.66,.05,2)})
 if(main.classList.contains('room')){rustle(2,.035);rustle(.04,.2)}
}
function music(){
 if(!window.AudioContext&&!window.webkitAudioContext)return
 if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();out=audio.createGain();out.gain.value=.65;out.connect(audio.destination)}
 playing=!playing
 if(playing){audio.resume();chime();measure();timer=setInterval(measure,1980)}
 else{clearInterval(timer);audio.suspend()}
 soundLabel()
}
function puzzleHTML(){
 return `<p>Scambiate due tessere alla volta e ricomponete la fotografia.</p>
 <div class="puzzleOptions"><label>Foto <select id="subject">${subjects.map(([,name],i)=>`<option value="${i}" ${subject===i?'selected':''}>${name}</option>`).join('')}</select></label>
 <label>Livello <select id="size">${['Facile · 2 × 2','Medio · 3 × 3','Difficile · 4 × 4'].map((name,i)=>`<option value="${i+2}" ${size===i+2?'selected':''}>${name}</option>`).join('')}</select></label></div>
 <div class="board"></div><p id="moves" aria-live="polite"></p>
 <div class="puzzleOptions"><button id="reference">Guarda la foto</button><button data-reset>Rimescola</button><button id="nextPicture">Foto successiva →</button></div>`
}
function mountPuzzle(round){
 round.innerHTML=puzzleHTML()
 const picker=round.querySelector('#subject')
 picker.onchange=()=>{subject=+picker.value;reset(true)}
 round.querySelector('#size').onchange=e=>{size=+e.target.value;reset(true)}
 round.querySelector('#nextPicture').onclick=()=>{picker.value=(subject+1)%subjects.length;picker.onchange()}
 reset(true)
}
const games=['Trova le differenze','Le coppie di famiglia','Chi sono?','I puzzle di famiglia']
function shuffle(values){
 const a=values.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function play(i){
 const area=main.querySelector('#play')
 area.innerHTML='<div class="choices">'+games.map((name,j)=>`<button data-game="${j}" aria-pressed="${i===j}">${name}</button>`).join('')+'</div><section id="round"></section>'
 area.querySelectorAll('[data-game]').forEach(btn=>btn.onclick=()=>{if(+btn.dataset.game!==i)play(+btn.dataset.game)})
 const round=area.querySelector('#round')
 if(i===3)mountPuzzle(round)
 else [differences,memory,riddles][i](round)
 const again=document.createElement('button')
 again.textContent='Giochiamo ancora';again.onclick=()=>{play(i);main.querySelector(".choices").scrollIntoView({block:"start"})}
 if(i!==3)area.append(again)
}
function differences(el){
 const details=[
  [72,65,'La luna nel cielo','<circle r="31" fill="#fff3bc"/>'],
  [235,60,'La stella in cima all’abete','<path fill="#ffcc57" d="M0 -29L8 -9L30 -8L13 6L18 28L0 15L-18 28L-13 6L-30 -8L-8 -9Z"/>'],
  [485,57,'Il fumo sopra il comignolo','<path d="M0 29Q-31 6 0 -7T-10 -40" stroke="#bfdde4" stroke-width="14" fill="none" stroke-linecap="round"/>'],
  [88,190,'Il cappello del pupazzo','<path fill="#9c2735" d="M-39 6H-23V-32H23V6H39V16H-39Z"/><path stroke="#e9b64d" stroke-width="8" d="M-23 0H23"/>'],
  [235,199,'La pallina rossa sull’abete','<circle r="19" fill="#d6343b" stroke="#ffd693" stroke-width="3"/><circle cx="-6" cy="-6" r="5" fill="#fff"/>'],
  [435,177,'La finestra tonda sotto il tetto','<circle r="21" fill="#ffdc80" stroke="#542f25" stroke-width="6"/><path stroke="#75432e" stroke-width="4" d="M-20 0H20M0 -20V20"/>'],
  [303,306,'Il regalo nella neve','<rect x="-32" y="-25" width="64" height="50" fill="#b62332"/><path stroke="#ffce62" stroke-width="10" d="M0 -25V25M-32 -11H32"/>'],
  [534,283,'La ghirlanda alla porta','<circle r="20" fill="none" stroke="#1b6142" stroke-width="12"/><path fill="#ff5341" d="M-15 -28L15 -12V-28L-15 -12Z"/>']
 ]
 const changes=shuffle(details.map((_,j)=>j)).slice(0,5)
 const found=new Set()
 function scene(side){
  return `<div class="village"><svg viewBox="0 0 600 360" aria-hidden="true">
  <rect width="600" height="360" fill="#193853"/>
  ${Array.from({length:72},(_,j)=>`<circle cx="${(j*157)%600}" cy="${(j*j*29+11)%255}" r="${2+j%3}" fill="#d7efff"/>`).join('')}
  <path fill="#527793" d="M0 201L130 82 247 195 372 76 600 221V360H0Z"/>
  <path fill="#d2e8ef" d="M82 126L130 82 181 131 138 114 125 129 116 113ZM321 125L372 76 425 110 372 99 354 118Z"/>
  <path fill="#fff6e2" d="M0 270Q200 220 600 265V360H0Z"/>
  <ellipse cx="92" cy="324" rx="76" ry="12" fill="#bdd5e1"/>
  <g fill="#fff" stroke="#bdd5e1" stroke-width="3"><circle cx="88" cy="283" r="48"/><circle cx="88" cy="222" r="33"/></g>
  <path d="M55 247Q90 263 120 247" stroke="#ab2637" stroke-width="13" fill="none"/>
  <path d="M88 225L124 231 88 235" fill="#ed832c"/>
  <circle cx="78" cy="219" r="4"/><circle cx="98" cy="219" r="4"/>
  <path fill="#75432e" d="M226 200h18v102h-18Z"/>
  ${[0,1,2].map(j=>`<path transform="translate(235 ${75+j*49})" fill="#105044" stroke="#e3f2ef" stroke-width="6" d="M0 0L-${48+j*16} 90Q0 110 ${48+j*16} 90Z"/>`).join('')}
  <path fill="#bf6241" d="M470 86H500V190H470ZM351 207L435 116 580 207V316H351Z"/>
  <path fill="#773328" stroke="#fff4e3" stroke-width="13" stroke-linejoin="round" d="M327 211L435 99 546 134 598 211H552L435 135 360 211Z"/>
  <rect x="375" y="235" width="79" height="55" fill="#ffdb83" stroke="#663219" stroke-width="8"/>
  <path stroke="#663219" stroke-width="5" d="M414 235V290M375 262H454"/>
  <rect x="497" y="228" width="74" height="88" fill="#653722"/>
  ${details.map(([x,y,,shape],j)=>side&&changes.includes(j)?'':`<g transform="translate(${x} ${y})">${shape}</g>`).join('')}
  </svg>${details.map(([x,y,h],j)=>`<button data-detail="${j}" aria-label="${h}" style="left:${x/6}%;top:${y/3.6}%"></button>`).join('')}</div>`
 }
 el.innerHTML=`<p>Toccate le 5 differenze in una delle due cartoline.</p><div class="scenes">${scene(0)}${scene(1)}</div><p role="status">0 su 5</p><button id="hint">Un indizio</button>`
 const status=el.querySelector('[role=status]'),hint=el.querySelector('#hint')
 hint.onclick=()=>{status.textContent=details[changes.find(j=>!found.has(j))][2]}
 el.querySelector('.scenes').onclick=e=>{
  const j=Number(e.target.dataset.detail)
  if(found.size===5||found.has(j))return
  if(!changes.includes(j)){status.textContent=found.size+' su 5 · Qui è tutto uguale. Riprovate!';return}
  found.add(j);chime()
  el.querySelectorAll('[data-detail="'+j+'"]').forEach(b=>b.disabled=true)
  hint.hidden=found.size===5
  status.textContent=hint.hidden?'5 su 5 · Che occhio! Avete trovato tutto.':found.size+' su 5 · '+details[j][2]
 }
}
function memory(el){
 const pairs=shuffle([0,2,3,4,6,7,8,9,10,12,13,15]).slice(0,6)
 const deck=shuffle([...pairs,...pairs])
 pairs.forEach(id=>{const preload=new Image();preload.src=src(id)})
 el.innerHTML='<p>Girate due fotografie alla volta e ritrovate le sei coppie.</p><div class="deck">'+deck.map((id,j)=>`<button data-index="${j}" aria-label="Carta ${j+1}">✦</button>`).join('')+'</div><p role="status">0 coppie su 6</p>'
 let first=null,busy=false,matches=0,tries=0
 const status=el.querySelector('[role=status]')
 el.querySelectorAll('[data-index]').forEach((btn,j)=>btn.onclick=()=>{
  if(busy||btn===first||btn.disabled)return
  btn.innerHTML=img(deck[j]);btn.removeAttribute('aria-label')
  if(!first){first=btn;return}
  const a=first;first=null;tries++
  if(deck[a.dataset.index]===deck[j]){
   a.disabled=btn.disabled=true;matches++;chime()
  }else{
   busy=true
   setTimeout(()=>{
    for(const card of [a,btn]){
     card.textContent='✦';card.setAttribute('aria-label','Carta '+(+card.dataset.index+1))
    }
    busy=false
   },1400)
  }
  status.textContent=(matches===6?'Tutte insieme, come nelle foto di famiglia!':matches+' coppie su 6')+' · Tentativi: '+tries
 })
}
function riddles(el){
 const people=['Duccio','Giuseppe','Caterina','Kiko','Ada','Mimmo']
 const clues=shuffle([
  ['Sono oculista, ma per Caty sono lo zio Dudù.',0,5],
  ['Per Duccio sono Peppe. Qualcuno mi chiama anche «babbo JJ».',1,12],
  ['A volte il babbo mi chiama Stella. Per la nonna sono «amore di nonna».',2,7],
  ['Per nonno Mimmo sono il Giudice Foti. In casa mi chiamano anche squalotto.',3,8],
  ['Non mi perdo le indagini in TV e ho sempre una carezza per Boris e Astro.',4,2],
  ['Ho lavorato sui treni e a Natale preparo il presepe. Sono anche nonno ovetto.',5,3]
 ])
 function ask(n){
  const [text,id,pic]=clues[n]
  const options=shuffle([id,...shuffle([0,1,2,3,4,5].filter(x=>x!==id)).slice(0,2)])
  el.innerHTML=`<article><small>Indovinello ${n+1} di 6</small><p>${text}</p>${options.map(x=>`<button data-person="${x}">${people[x]}</button>`).join('')}<div role="status"></div></article>`
  const status=el.querySelector('[role=status]')
  el.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.person!==id){b.disabled=true;status.textContent='Provate con un altro nome.';return}
   chime()
   el.querySelectorAll('[data-person]').forEach(x=>x.hidden=true)
   status.innerHTML=`<p>È proprio ${people[id]}!</p>${img(pic)}<p>${photos[pic][1]}</p>`+(n<5?'<button>Prossimo indizio →</button>':'<p>Sei su sei! Vi conoscete proprio bene.</p>')
   if(n<5)status.querySelector('button').onclick=()=>ask(n+1)
  })
 }
 ask(0)
}

show('intro')
