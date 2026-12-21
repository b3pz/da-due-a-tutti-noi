const luckyPhoto='', voices=[]
const main=document.querySelector('main'), modal=document.querySelector('dialog')
const names=['Le fotografie','Il nostro album','L’albero dei ricordi','Per te, Ada','Il viaggio di Mimmo','Il puzzle dei fratelli','Gli auguri']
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
let tiles,selected,moves
function board(){
 const won=tiles.every((t,i)=>t===i)
 document.querySelector('.board').innerHTML=tiles.map((t,i)=>`<button aria-label="Tessera ${i+1}" aria-pressed="${selected===i}" data-tile="${i}" style="background-position:${t%3*50}% ${Math.floor(t/3)*50}%" ${won?'disabled':''}></button>`).join('')
 document.querySelector('#moves').textContent='Mosse: '+moves+(won?' · Bravissimi! Eccoci di nuovo insieme.':'')
}
const views=[
 ()=>`<p>Toccate una cornice per guardare da vicino.</p><div class="wall">${[0,1,5,14,7,15].map(i=>photo(i)).join('')}</div><article class="then"><h2>Ieri e oggi</h2><div class="pair">${photo(12,'Giuseppe e Duccio ＋')}${photo(10,'Caty e Kiko ＋')}</div><p>Prima tenevate in braccio noi. Oggi tenete in braccio i nostri figli.</p></article>`,
 ()=>'<div id="pages">'+album()+'</div>',
 ()=>`<p>Toccate una pallina per scoprire un ricordo.</p><div class="tree">${art('albero.png')}${[6,8,9,10,11,15].map((i,j)=>photo(i,['Natale','Ada','Mimmo','I fratelli','Merenda','Insieme'][j]+' ＋')).join('')}<button id="lucky">★ Lucky ＋</button></div>`,
 ()=>`<div class="duet"><div class="pair">${photo(2)}${photo(8)}</div><article><h2>Cara mamma,</h2>quando dici «amore di nonna» a Caterina, nella tua voce riconosciamo quella di quando eravamo piccoli noi. E basta guardare come tieni Kiko per capire che quel posto in braccio a te è ancora lì.<p>Tra un talk show del pomeriggio e un’indagine in televisione, c’è sempre una carezza anche per Boris e Astro. Con te ogni animale trova casa.</p>Grazie per la dolcezza con cui ci tieni tutti insieme, anche adesso che siamo diventati così tanti.</article></div>`,
 journey,
 ()=>`<p>Scambiate due tessere alla volta e ricomponete la fotografia.</p><div class="board"></div><p id="moves" aria-live="polite"></p><button data-reset>Mescolate di nuovo</button>`,
 ()=>`<div class="ending"><div class="years">${img(0)}${img(13)}</div><article class="letter"><h2>Cari mamma e babbo,</h2>${['L’8 dicembre 1988 eravate in due.','Non potevate sapere quanta vita sarebbe nata da quel giorno.','Quante risate, quanti sacrifici, quanti abbracci.','Oggi, quando ci guardate tutti insieme, ricordatevi una cosa.','<strong>Tutto questo siete voi.</strong>','Grazie per la casa che ci avete dato. Vi vogliamo bene.','<em>Buon Natale, Ada e Mimmo!</em>','Giuseppe, Federica, Duccio, Caterina e Kiko'].map((t,j)=>`<p style="--delay:${1+j*1.65}s">${t}</p>`).join('')}</article></div><button id="skip">Leggete subito tutto</button>`
]
function reset(){
 tiles=[0,1,2,3,4,5,6,7,8]
 do{for(let i=8;i;i--){let j=Math.floor(Math.random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}}while(tiles.every((t,i)=>t===i))
 moves=0;selected=null;board()
}
function show(k){
 const i=rooms.indexOf(k)
 page=0;lastStop=null
 main.className=k
 main.innerHTML=k==='intro'?intro():k==='room'?room():`<header><button class="back">← Torna alla stanza</button></header><h1>${names[i]}</h1>${views[i]()}<footer>${i<6?link(i+1):'<button class="back">Vi vogliamo bene. Riapriamo i ricordi?</button>'}</footer>`
 if(i===4)place(0)
 if(i===5)reset()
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
  if(luckyPhoto)picture.src=luckyPhoto
  modal.querySelector('p').textContent='★ Lucky · 2009–2019. Vi ricordate come cercava sempre di starvi appiccicato? Per lui, il nostro piccolo mangione, teniamo accesa la stella più alta.'
  modal.showModal()
 }
 if(d.photo){modal.querySelector('img').hidden=false;modal.querySelector('img').src=src(d.photo);modal.querySelector('p').textContent=photos[d.photo][1];modal.showModal()}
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
  board();main.querySelectorAll('[data-tile]')[i].focus()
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
show('intro')
