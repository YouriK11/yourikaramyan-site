const $ = selector => document.querySelector(selector)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
// Ajouter ici les agences après vérification de leurs annonces. URL ?agence=identifiant
const agences = new Map([
  // ['identifiant', {nom: '…', observation: '…'}],
])
const agence = agences.get(new URLSearchParams(location.search).get('agence'))
if (agence?.nom && agence.observation) {
  $('#agence').textContent = agence.nom + ' · ' + agence.observation
  $('#agence').hidden = false
}

const loop = $('#boucle')
let auto = !motion.matches
function playLoop(){
  if (!loop.src) loop.src = 'media/boucle.mp4'
  loop.play().catch(()=>{})
}
loop.onplay = () => $('#pause').textContent = 'Pause'
loop.onpause = () => $('#pause').textContent = 'Lire'
$('#pause').onclick = () => {
  auto = loop.paused
  if (auto) playLoop()
  else loop.pause()
}
motion.onchange = () => { if(motion.matches){ auto=false; loop.pause() } }
const observer = new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if (!isIntersecting) target.pause()
    else if(target === loop && auto) playLoop()
  }
})
observer.observe(loop)


function reveal(){
  $('#demo').hidden = false
  $('#etapes').hidden = false
  updateStep()
}
$('fieldset').onchange = event=>{
  $('#suite').hidden = true
  $('#reponse strong').textContent = event.target === $('input[name=vote]')
    ? 'Vous avez choisi la photo d’agence. Regardez maintenant ce que le mouvement et la lumière ajoutent à la même maison.'
    : 'Moi aussi. Pourtant, c’est la même maison.'
  $('#reponse').hidden = false
  reveal()
}
$('#suite').onclick = reveal
function anchor(){
  if (['#videos','#photos','#projection','#offre','#visite','#plans','#contact'].includes(location.hash)){
    reveal()
    $(location.hash === '#plans' ? '#visite' : location.hash).scrollIntoView()
  }
}
window.onhashchange = anchor

const steps = [...$('#etapes').querySelectorAll('a')]
const sections = steps.map(link=>$(link.hash))
function updateStep(){
  // la barre des étapes n'apparaît qu'une fois arrivé dans la démonstration, pour ne pas cacher l'en-tête
  const nav = $('#etapes')
  const dedans = !$('#demo').hidden && $('#demo').getBoundingClientRect().top < 60
  nav.classList.toggle('visible', dedans)
  nav.inert = !dedans
  if ($('#demo').hidden) return
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const index = bottom ? steps.length-1 : Math.max(0,sections.findLastIndex(section=>section.getBoundingClientRect().top <= innerHeight * .35))
  const current = steps[index]
  if(current.hasAttribute('aria-current')) return
  steps.forEach(link=>link.removeAttribute('aria-current'))
  current.setAttribute('aria-current','step')
  nav.scrollLeft = current.offsetLeft - (nav.clientWidth-current.offsetWidth)/2
}
const stepObserver = new IntersectionObserver(updateStep,{threshold:[0,.25,.5,.75,1]})
sections.forEach(section=>stepObserver.observe(section))
window.addEventListener('scroll',updateStep,{passive:true})
window.addEventListener('resize',updateStep)


function imageUrl(key){
  return 'media/'+key+'.webp'+(['grenier','coupe-grenier'].includes(key) ? '?v=20261217b' : '')
}
function choices(container, items, select, thumbnails=true){
  const group = $(container)
  items.forEach(([key,name],i)=>{
    const button = document.createElement('button')
    if(thumbnails){
      const img = document.createElement('img')
      img.alt = ''
      img.loading = 'lazy'
      img.src = imageUrl(key)
      button.append(img)
    }
    button.append(name)
    button.onclick = event=>{
      if(container !== '#details'){
        for(const child of group.children) child.setAttribute('aria-pressed',child===button)
      }
      select(...items[i])

    }
    group.append(button)
  })
  if(container === '#paires') group.firstChild.click()
}
const clips = [
  ['soir','Reel','reel'],['affiche-portail','Portail et cour','portail'],
  ['affiche-hall','Hall','hall'],['affiche-sejour','Séjour','sejour'],
  ['affiche-cuisine','Cuisine','cuisine'],['affiche-terrasse','Terrasse','terrasse'],
  ['affiche-jardin','Jour → nuit','jardin'],['affiche-recul','Recul aérien','recul'],
  ['affiche-vol','Survol 3D','vol'],['affiche-ouverture','Vue d’ensemble','ouverture'],
  ['affiche-sejour-ia','Séjour, projection','sejour-ia'],
  ['affiche-diner-ia','Dîner pour six, projection','diner-ia'],
  ['affiche-chambre-ia','Chambre, projection','chambre-ia']
]
const strip = $('#telephones')
const phones = [...strip.children]
const projections = $('#projections')
const rooms = [['sejour-ia','Séjour'],['diner-ia','Salle à manger'],['terrasse','Terrasse']]
const roomPhones = rooms.map(([file,name])=>{
  const b = document.createElement('button')
  b.className = 'phone'
  b.innerHTML = '<video muted loop playsinline preload="none"></video><span></span><small>Projection IA</small>'
  loadPhone(b,['affiche-'+file,name,file])
  b.onclick = ()=>openCinema(b)
  projections.append(b)
  return b
})
const cinema = $('#cinema')
const large = $('#cinema video')
const mobile = matchMedia('(max-width:760px)')
let visible = false, roomsVisible = false, running = !motion.matches
function foreground(row,buttons){
  const center = row.getBoundingClientRect().left + row.clientWidth/2
  const distance = b => Math.abs(b.getBoundingClientRect().left + b.offsetWidth/2 - center)
  return buttons.reduce((a,b)=>distance(a)<distance(b)?a:b)
}
function playback(){
  $('#lecture').textContent = running ? 'Pause' : 'Lire les vidéos'
  playRow(strip,phones,visible)
  playRow(projections,roomPhones,roomsVisible && !motion.matches)
}
function playRow(row,buttons,inView){
  const active = mobile.matches ? foreground(row,buttons) : null
  for(const b of buttons){
    const v = b.querySelector('video')
    const play = inView && running && !cinema.open && !document.hidden && (!active || active===b)
    if(!play) v.pause()
    else if(v.paused){
      if(!v.getAttribute('src')) v.src = v.dataset.src
      v.play().catch(()=>{})
    }
  }
}
function loadPhone(b,[poster,name,file]){
  const v = b.querySelector('video')
  v.pause()
  v.removeAttribute('src')
  v.poster = 'media/'+poster+'.webp'
  v.dataset.src = 'media/'+file+'.mp4'
  v.load()
  b.querySelector('span').textContent = file==='reel'?'Reel complet':name
  b.setAttribute('aria-label','Agrandir · '+b.querySelector('span').textContent+(b.querySelector('small')?' · Projection IA':''))
}
phones.forEach((b,i)=>{
  loadPhone(b,clips[[1,0,6][i]])
  b.onclick = ()=>openCinema(b)
})
function openCinema(b){
    $('#cinema strong').textContent = b.querySelector('span').textContent
    large.src = b.querySelector('video').dataset.src
    cinema.showModal()
    playback()
    large.muted = false
    large.play().catch(()=>{})
}
cinema.onclose = ()=>{ large.pause(); playback() }
$('#lecture').onclick = ()=>{running=!running; playback()}
motion.addEventListener('change',()=>{
  running=!motion.matches
  if(motion.matches) for(const b of roomPhones){
    const v=b.querySelector('video')
    v.removeAttribute('src')
    v.load()
  }
  playback()
})
strip.onscroll = playback
projections.onscroll = playback
window.addEventListener('resize',playback)
document.addEventListener('visibilitychange',playback)
new IntersectionObserver(([entry])=>{
  visible = entry.isIntersecting
  playback()
}).observe(strip)
new IntersectionObserver(([entry])=>{
  roomsVisible = entry.isIntersecting
  playback()
}).observe(projections)
choices('#clips',clips,(poster,name,file)=>{
  const b = phones[file==='reel'?1:['jardin','recul','terrasse','vol'].includes(file)?2:0]
  if(file!=='reel') loadPhone(b,[poster,name,file])
  b.scrollIntoView({block:'center',inline:'center'})
  playback()
})
const comparison = $('.comparaison')
function setPosition(percent){
  const value = Math.max(0,Math.min(100,Math.round(percent)))
  comparison.style.setProperty('--position',value+'%')
  comparison.setAttribute('aria-valuenow',value)
  comparison.setAttribute('aria-valuetext',value+' % photo d’agence, '+(100-value)+' % photo retravaillée')
}
function drag(event){
  const bounds = comparison.getBoundingClientRect()
  setPosition(100*(event.clientX-bounds.left)/bounds.width)
}
comparison.onpointerdown = event=>{
  if(!event.isPrimary || event.button!==0) return
  comparison.focus({preventScroll:true})
  comparison.setPointerCapture(event.pointerId)
  drag(event)
}
comparison.onpointermove = event=>{
  if(event.isPrimary && comparison.hasPointerCapture(event.pointerId)) drag(event)
}
comparison.onkeydown = event=>{
  const value = Number(comparison.getAttribute('aria-valuenow'))
  const targets = {ArrowLeft:value-1,ArrowRight:value+1,ArrowDown:value-1,ArrowUp:value+1,Home:0,End:100}
  if(!Object.hasOwn(targets,event.key)) return
  event.preventDefault()
  setPosition(targets[event.key])
}
choices('#paires',[
  ['facade','Façade',4],['arriere','Jardin',1],['sejour','Séjour',6],
  ['cuisine','Cuisine',9],['sdb','Salle de bains',16],['terrasse','Terrasse',20]
],(key,name,id)=>{
  $('#avant').src = 'media/agence-'+id+'.webp'
  $('#apres').src = imageUrl('ameliore-'+key)
  comparison.setAttribute('aria-label',name+' · Comparer la photo d’agence à gauche et la photo retravaillée à droite')
  setPosition(50)
},false)
function enlarge(key,title){
  $('dialog strong').textContent = title
  $('dialog img').alt = title
  $('dialog img').src = imageUrl(key)
  $('dialog').showModal()
}
choices('#details',[
  ['panneaux','Panneaux solaires'],['reflet','Vitrage'],['agence-10','Rampe · Photo'],['agence-22','Combles · Photo'],
  ['garage','Garage'],['poele','Poêle'],['coupe-rez','Rez 3D'],['coupe-etage','Étage 3D'],['coupe-grenier','Combles 3D']
],(key,name)=>enlarge(key,name+(key.startsWith('agence')?' d’agence':' · Visualisation générée numériquement')))

const frame = $('iframe')
let level
function updateLevel(k){
  level = k
  $('#navigation').hidden = $('#aide').hidden = false
  $('#trajet').hidden = k !== 'rez'
  $('#plan').hidden = k === 'grenier'
  for(const b of document.querySelectorAll('[data-k]')) b.setAttribute('aria-pressed',b.dataset.k===k)
}
$('#ouvrir').onclick = ()=>{
  $('#ouvrir').disabled = true
  $('#ouvrir').textContent = 'Ouverture…'
  frame.onload = ()=>{
    $('#ouvrir').hidden = $('#toit').hidden = true
    frame.hidden = false
    frame.contentWindow.visite.start(updateLevel)
  }
  frame.src = 'visite/index.html?integree'
}
$('#niveaux').onclick = e=>{
  if(e.target.dataset.k) frame.contentWindow.visite.go(e.target.dataset.k)
}
$('#trajet').onclick = e=>{
  if(e.target.dataset.i){
    frame.scrollIntoView({block:'center'})
    frame.contentWindow.visite.room(+e.target.dataset.i)
  }
}
$('#plan').onclick = ()=>enlarge(level==='rez'?'agence-28':'agence-29','Plan d’agence · '+(level==='rez'?'Rez':'Étage'))
$('#plein').hidden = !document.fullscreenEnabled
$('#plein').onclick = ()=> document.fullscreenElement ? document.exitFullscreen() : $('#explorer').requestFullscreen()
document.onfullscreenchange = ()=> $('#plein').textContent = document.fullscreenElement ? 'Quitter le plein écran':'Plein écran'
anchor()
updateStep()
// lien mail : sur un ordinateur sans logiciel de messagerie, le lien ne fait rien. On copie aussi l'adresse et on le dit.
const ADRESSE = 'yourikaramyan@gmail.com'
function copierAdresse(bouton){
  const fini = ok => { bouton.dataset.texte ??= bouton.textContent; bouton.textContent = ok ? 'Adresse copiée' : ADRESSE; setTimeout(()=>bouton.textContent = bouton.dataset.texte, 2500) }
  navigator.clipboard?.writeText(ADRESSE).then(()=>fini(true), ()=>fini(false)) ?? fini(false)
}
document.querySelectorAll('#contact a[href^="mailto:"].cta').forEach(a=>a.addEventListener('click',()=>copierAdresse(a)))
$('#copier').onclick = e=>copierAdresse(e.currentTarget)

