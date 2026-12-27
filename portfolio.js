const panel = $('panel');
let sceneAPI, timer, pending, lastHover = -1;
const audio = new Audio();
audio.volume = .23;
function tick(){
  if ($('sound').getAttribute('aria-pressed') !== 'true') return;
  audio.currentTime = 0;
  audio.play().catch(()=>{ $('sound').textContent='NO AUDIO' });
}
$('sound').onclick = e=>{
  const enabled = e.target.getAttribute('aria-pressed') !== 'true';
  e.target.setAttribute('aria-pressed',enabled);
  e.target.textContent = enabled ? 'SOUND ON' : 'SOUND OFF';
  if(!audio.src) audio.src='assets/click.mp3';
  if(enabled) tick(); else audio.pause();
};
function preview(i){
  if(i===lastHover)return;
  lastHover=i;
  clearTimeout(timer);
  const el=$('peek');
  el.classList.remove('visible');
  if(i<0 || panel.open || lowEnd)return;
  timer=setTimeout(()=>{
    const w=WORKS[i];
    el.firstElementChild.src='assets/'+w.id+'-thumb.webp';
    el.lastElementChild.textContent=w.title+' / '+w.tags;
    el.style.borderColor=w.accent;
    el.classList.add('visible');
  },240);
}
document.documentElement.addEventListener('mouseleave',()=>preview(-1));
const cases={
  proem:[
    'A first-time visitor needs a way into the exhibition and a quick route to practical information. Both have to fit alongside a photograph that sets the scale of the museum.',
    'The building supplies the grid. I placed the headline against the concrete, kept exhibition details near the edges and reserved a red block for entering the show. “Plan your visit” sits beside it as a quieter second action.',
    'Heavy sans-serif headlines contrast with small catalogue labels. Warm paper backgrounds break up the full-width architecture. The red action stays consistent as the images change.',
    'On a narrow screen the two actions stack below the headline. The crop keeps the red artwork in view and the menu collapses to a single label.',
    'Enter the exhibition, then compare that route with planning a visit.',['#eeede6','#21211f','#c53822']
  ],
  vert:[
    'How can a visitor get a sense of a fragrance before reading its list of notes?',
    'I used mist, rock and green light to suggest the contrast between fresh tea and a woody base. The silhouette of the bottle interrupts the landscape, giving the eye one clear place to land.',
    'A fine wordmark and compact navigation leave the bold headline and the glass bottle in the foreground. Pale lettering separates the message from the deep green background.',
    'The horizontal pairing becomes a vertical sequence. The headline moves above the bottle, keeping the label readable without shrinking the entire scene.',
    'Scroll from the bottle to the fragrance notes and follow the changes in scale.',['#071b14','#42765b','#e5ede7']
  ],
  nova:[
    'Players need to find a category or a familiar game while offers, live updates and a large catalogue compete for attention.',
    'I separated persistent navigation from the changing promotions. A broad banner leads into category shortcuts, then repeated rows of covers. Each row has its own heading and a route into the full selection.',
    'Dark violet panels contain the colourful covers. The category tiles repeat the same icon and label structure, while brighter gradients distinguish primary actions.',
    'On mobile the sidebar gives way to a menu. Four shortcuts remain in reach under the banner and a compact grid brings the first games into view.',
    'Compare browsing by category with opening the full Top Games collection.',['#100d24','#602bd5','#cd62ff']
  ],
  breach:['Introduce a fractured New York and its factions without making visitors read the backstory first.','The floating debris frames a distressed title. Red accents separate the main action from the monochrome skyline, then the page moves into divisions and operations.'],
  glow:['Explain how shared interests can start a conversation.','I paired the headline with a phone and profile photos. Warm pink highlights connect the matching idea to the action, while the pale background keeps the portraits distinct.'],
  signal:['Give listeners a path to the latest release while keeping tour information visible.','I used a split portrait and oversize type for the band identity. A yellow strip separates tour dates from the red release controls and anchors the transition into the album section.'],
  oldest:['Make the building itself the entry point to this fan project.','The low viewpoint exaggerates the height of the façade. Centred white type echoes its symmetry and a restrained palette carries the architectural theme through the different sectors.']
};
const cv='<a class="utility" download href="Alex-Y.pdf">DOWNLOAD PROJECT CV ↓</a>';
const contacts=['@tharnwow','alex16wow@gmail.com'];
const links=['https://t.me/tharnwow','mailto:'+contacts[1]];
function display(title,code,html){
  preview(-1);
  $('heading').textContent=title;
  $('code').textContent=code;
  $('content').innerHTML=html;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  $('exit').focus({preventScroll:true});
}
function grid(){
  display('Selected work','INDEX / 07', '<div class="tiles">'+WORKS.map((w,i)=>`
    <a href="#${slug(w)}" data-work="${i}" style="--tone:${w.accent}">
    <img src="assets/${w.id}-thumb.webp" alt="" width="880" height="495">
    <strong>0${i+1} &nbsp; ${w.title} ↗</strong><span>${w.tags}</span></a>`).join('')+'</div>');
}
function notes(i){
  const w=WORKS[i], [problem,approach,system,mobile,task,palette]=cases[w.id];
  const live=`<a class="utility" href="${w.url}" target="_blank" rel="noopener">VIEW LIVE SITE ↗</a>`;
  display(w.title,'DESIGN NOTES / 0'+(i+1),`
    <p>${w.tags} · Solo design & development · 2026</p><p>${w.text}</p>${live}
    <div class="screens"><img src="assets/${w.id}1.webp" alt="${w.title} desktop layout">
    ${mobile?`<img src="assets/${w.id}-phone.webp" alt="${w.title} mobile layout">`:''}</div>
    <h3>01 / Design challenge</h3><p>${problem}</p><h3>02 / Approach</h3><p>${approach}</p>
    ${system?`<h3>03 / Visual system</h3><p>${system}</p>
    <div class="swatches">${palette.map(c=>`<span style="border-color:${c}">${c}</span>`).join('')}</div>
    <h3>04 / Mobile layout</h3><p>${mobile}</p>`:''}
    <div class="tiles">${[2,3].map(j=>`<img loading="lazy" src="assets/${w.id}${j}.webp" alt="${w.title} interface detail ${j-1}">`).join('')}</div>
    ${task?`<h3>05 / Try the prototype</h3><p>${task}</p>`:''}
    ${live} <button class="utility" data-grid>ALL WORKS</button>`);
}
function about(){
 display('Alex Y','PERSONNEL FILE / 001',`
 <h3>Digital designer</h3><p>I design and build interactive websites. My work ranges from the quiet exhibition spaces of PROEM to the dense game catalogue of Nova Casino. I take each project from its first visual concept to a working site.</p>
 <h3>Practice</h3><p>UI/UX design · Art direction · Creative development</p>
 <h3>Inside this portfolio</h3><p>I use Three.js for the gallery, GSAP for camera transitions and HTML, CSS and JavaScript for the project index.</p>
 ${cv} <button class="utility" data-contact>GET IN TOUCH ↗</button>`);
}
function contact(){
 display('Let’s talk','CONTACT / ALEX Y',`<p>Have a project in mind? Send a short brief or a link to your work.</p>`+
 contacts.map((c,i)=>`<div class="row"><a href="${links[i]}">${c} ↗</a><button class="utility" data-copy="${i}">COPY</button></div>`).join('')+cv);
}
function slug(w){return ({nova:'nova-casino',vert:'vert-pulse',oldest:'the-oldest-house',signal:'signal-saints'})[w.id]||w.id}
function changeView(i){
  const hash=i<0?'':'#'+slug(WORKS[i]);
  if(location.hash!==hash) history[i<0?'replaceState':'pushState'](null,'',location.pathname+location.search+hash);
  document.body.classList.toggle('focused',i>=0);
  preview(-1);tick();
}
function route(){
  clearTimeout(pending);
  const i=WORKS.findIndex(w=>'#'+slug(w)===location.hash);
  if(!sceneAPI)return i<0?grid():notes(i);
  panel.close();
  if(!sceneAPI.select(i))pending=setTimeout(route,100);
}
function fallback(){
  sceneAPI=null;
  document.body.classList.remove('focused');
  $("home").onclick=$("n-work").onclick=grid;
  $('veil')?.remove();
  document.body.classList.add('basic');
  $('grid').textContent='ALL WORKS';
  route();
}
$('gl').addEventListener('webglcontextlost',fallback);
window.addEventListener('hashchange',route);
$('exit').onclick=()=>panel.close();
$('grid').onclick=grid;
$('n-about').onclick=about;
$('n-contact').onclick=contact;
$('read').onclick=()=>notes(sceneAPI.current());
$('content').onclick=async e=>{
  const b=e.target.closest('button,a');
  if(!b)return;
  if(b.hasAttribute('data-grid'))grid();
  if(b.hasAttribute('data-contact'))contact();
  if(b.dataset.work!==undefined && !e.ctrlKey && !e.metaKey){
    e.preventDefault();
    const i=Number(b.dataset.work);
    if(!sceneAPI){history.pushState(null,'',b.hash);notes(i)}
    else {panel.close();if(location.hash===b.hash)route();else location.hash=b.hash}
  }
  if(b.dataset.copy!==undefined){
    const value=contacts[b.dataset.copy];
    try{await navigator.clipboard.writeText(value);b.textContent='COPIED';setTimeout(()=>b.textContent='COPY',1400)}
    catch{window.prompt('Copy contact',value)}
  }
};
if(lowEnd && !reduce){
  try{
    if(!localStorage.astralHint){
      $('hint').hidden=false;
      localStorage.astralHint='seen';
      setTimeout(()=>$('hint').hidden=true,6500);
    }
  }catch{}
}
panel.addEventListener('close',()=>{
 if(!sceneAPI) history.replaceState(null,'',location.pathname+location.search);
});
