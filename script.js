'use strict';
const $ = id => document.getElementById(id);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const images = {wood:'dark-wood.png',approach:'approach.webp',ascent:'ascent.webp',leopard:'leopard.webp',lion:'lion.webp',wolf:'wolf.webp',retreat:'retreat.webp',virgil:'virgil.webp',gate:'gate.webp',vestibule:'vestibule.webp',acheron:'acheron-charon.webp',limbo:'limbo.webp',limboLandscape:'limbo-landscape.webp',lustfulWide:'lustful-wide.webp',francescaClose:'francesca-close.webp',minosWide:'minos-wide.webp',cocytusWide:'cocytus-wide.webp',ascentCavern:'ascent-cavern.webp',luciferApproach:'lucifer-approach.webp',lustful:'lustful.webp',avaricious:'avaricious.webp',suicides:'suicides.webp',lucifer:'lucifer.webp',minos:'minos.webp',cocytus:'cocytus.webp',distant:'lucifer-distant.webp',stars:'stars.webp'};
const scenes = [
 {title:'CANTO I · THE DARK WOOD',verse:'So bitter is it, death is little more;',note:'The forest appears only in fragments.',image:'wood',mode:'opening',action:'CONTINUE READING →'},
 {title:'CANTO I · THE DARK WOOD',verse:'I cannot well repeat how there I entered,\nSo full was I of slumber at the moment\nIn which I had abandoned the true way.',note:'You cannot remember how you came here.',image:'wood',mode:'opening',action:'CONTINUE READING →'},
 {title:'CANTO I · THE DARK WOOD',verse:'Midway upon the journey of our life\nI found myself within a forest dark,\nFor the straightforward pathway had been lost.',note:'The forest comes into focus. A single path lies ahead.',image:'wood',mode:'reading',action:'FOLLOW THE PATH →'},
 {title:'CANTO I · THE ASCENT',verse:'But after I had reached a mountain’s foot,\nAt that point where the valley terminated…',note:'Beyond the trees, a hillside catches the light.',image:'approach',mode:'travel',action:'FOLLOW THE PATH →'},
 {title:'CANTO I · THE LEOPARD',verse:'And lo! almost where the ascent began,\nA panther light and swift exceedingly…',note:'The spotted beast crosses before you again and again.',image:'leopard',mode:'travel',sound:'leopard',action:'ATTEMPT TO PASS →'},
 {title:'CANTO I · THE LION',verse:'He seemed as if against me he were coming\nWith head uplifted, and with ravenous hunger…',note:'The lion approaches. The way forward grows more dangerous.',image:'lion',mode:'blink',sound:'lion',action:'DRAW BACK →'},
 {title:'CANTO I · THE SHE-WOLF',verse:'And a she-wolf, that with all hungerings\nSeemed to be laden in her meagreness…',note:'The she-wolf extinguishes your hope of reaching the hill.',image:'wolf',mode:'blink',sound:'she-wolf',action:'RETREAT →'},
 {title:'CANTO I · THE RETREAT',verse:'And as he is who willingly acquires,\nAnd the time comes that causes him to lose…',note:'You are driven backward toward the sunless valley.',image:'retreat',mode:'retreat',action:'LOOK INTO THE DARKNESS →'},
 {title:'CANTO I · VIRGIL',verse:'Have pity on me,',note:'A figure emerges from the gloom. Virgil offers another road: through the world below.',image:'virgil',mode:'blink',action:'FOLLOW VIRGIL →'},
 {title:'CANTO III · THE GATE',verse:'All hope abandon, ye who enter in!',note:'The inscription is carved above the entrance. Virgil leads you toward the threshold.',image:'gate',mode:'travel',action:'CROSS THE THRESHOLD →'},
 {title:'CANTO III · THE VESTIBULE',verse:'Here sighs and lamentations and loud cries\nWere echoing across the starless air…',note:'Beyond the gate, the souls who refused to choose pursue a banner without rest.',image:'vestibule',mode:'blink',action:'FOLLOW VIRGIL →'},
 {title:'CANTO III · THE ACHERON',verse:'And lo! towards us coming in a boat\nAn old man, hoary with the hair of eld…',note:'At the black river, Charon gathers the dead. He refuses the living traveler until Virgil intervenes.',image:'acheron',mode:'blink',action:'LISTEN TO THE RIVER →'},
 {title:'CANTO III · THE EARTHQUAKE',verse:'The tearful earth gave forth a blast of wind,\nAnd fulminated a vermilion light…',note:'The ground trembles. A red flash overwhelms your sight. You lose consciousness beside the Acheron.',image:'acheron',mode:'blink',action:'AWAKEN BELOW →'},
 {title:'CANTO IV · LIMBO',verse:'Here, as mine ear could note, no lamentation\nSave of sighs, that made the eternal air\nTremble…',note:'You awaken beyond Acheron. No cries of torment: only the sighs of those who live without hope.',image:'limboLandscape',mode:'blink',action:'FOLLOW VIRGIL →'},
 {title:'CANTO IV · THE NOBLE CASTLE',verse:'We came unto a noble castle’s foot,\nSeven times encompassed with lofty walls…',note:'Within Limbo, Virgil leads you among poets and philosophers. The quiet is not peace.',image:'limbo',mode:'blink',action:'DESCEND TO THE SECOND CIRCLE →'},
 {title:'CANTO V · MINOS',verse:'There standeth Minos horribly, and snarls;\nExamines the transgressions at the entrance…',note:'The damned confess their sins before the judge of the second circle. Dante and Virgil watch as Minos decides their depths.',image:'minosWide',mode:'blink',action:'WATCH THE JUDGMENT →'},
 {title:'CANTO V · THE JUDGMENT',verse:'As many times as he himself engirds him,\nSo many grades he wishes it sent down.',note:'Minos coils his tail around his body to number the circles below. Virgil speaks, and the judge must let the living traveler pass.',image:'minosWide',mode:'blink',action:'ENTER THE STORM →'},
 {title:'CANTO V · THE LUSTFUL',verse:'The infernal hurricane that never rests\nHurtles the spirits onward in its rapine;',note:'An unending wind carries those who surrendered reason to desire. No one may choose where it takes them.',image:'lustfulWide',mode:'blink',action:'WATCH THE SOULS →'},
 {title:'CANTO V · FRANCESCA AND PAOLO',verse:'Love, that on gentle heart doth swiftly seize,\nSeized this man for the person beautiful…',note:'Two figures travel together in the storm. Dante hears Francesca recount how love and a book led to their deaths.',image:'francescaClose',mode:'blink',action:'DESCEND WITH VIRGIL →'},
 {title:'CANTO VII · THE AVARICIOUS AND PRODIGAL',verse:'Why keepest? and, Why squanderest thou?',note:'Two crowds strain against enormous weights. They crash together, turn, and begin again. Neither hoarding nor waste can release them.',image:'avaricious',mode:'blink',effect:'boulder-impact',action:'WITNESS THE COLLISION →'},
 {title:'CANTO VII · THE ENDLESS RETURN',verse:'Thus they returned along the lurid circle,\nOn either hand unto the opposite point…',note:'The stones grind onward. Their labor has no end, no gain, no destination.',image:'avaricious',mode:'blink',effect:'boulder-impact',action:'DESCEND WITH VIRGIL →'},
 {title:'CANTO XIII · THE WOOD OF THE SUICIDES',verse:'No foliage green, but of a dusky colour…',note:'The branches twist into unnatural shapes. Virgil asks you to break a little twig from one of the trees.',image:'suicides',mode:'blink',action:'BREAK THE BRANCH →'},
 {title:'CANTO XIII · THE BLEEDING TREE',verse:'Why dost thou mangle me?',note:'Blood darkens the broken wood. A human voice emerges from the trunk. The tree was once a living person.',image:'suicides',mode:'blink',action:'LISTEN TO THE SOUL →'},
 {title:'CANTO XIII · THE VOICE IN THE WOOD',verse:'Men once we were, and now are changed to trees;',note:'The soul tells its story. Here the violence once directed against the self becomes an imprisonment within wood.',image:'suicides',mode:'blink',action:'FOLLOW VIRGIL DOWNWARD →'},
 {title:'CANTO XXXII · COCYTUS',verse:'And as to croak the frog doth place himself\nWith muzzle out of water…',note:'At the bottom of Hell, the traitors are imprisoned in a lake of ice. The deeper the betrayal, the more completely the ice confines them.',image:'cocytusWide',mode:'blink',effect:'ice-cracking',action:'CROSS THE FROZEN LAKE →'},
 {title:'CANTO XXXIV · SOMETHING IN THE ICE',verse:'The Emperor of the kingdom dolorous\nFrom his mid-breast forth issued from the ice;',note:'Beyond the frozen souls, an immense shape stirs in the darkness. Its beating wings make the wind that freezes this place.',image:'luciferApproach',mode:'blink',action:'DRAW NEARER →'},
 {title:'CANTO XXXIV · THE EMPEROR OF HELL',verse:'If he was fair as he is now hideous…',note:'Lucifer is not enthroned. He is trapped from the chest down in Cocytus, imprisoned by the ice his own wings create.',image:'lucifer',mode:'blink',action:'BEHOLD HIS FACES →'},
 {title:'CANTO XXXIV · THE THREE FACES',verse:'O how great a marvel did it seem to me,\nWhen I beheld three faces on his head!',note:'Three mouths torment Judas, Brutus, and Cassius. His wings beat ceaselessly, producing the wind that freezes his prison.',image:'lucifer',mode:'blink',action:'FOLLOW VIRGIL BELOW →'},
 {title:'CANTO XXXIV · THE PASSAGE',verse:'And he to me: Thou still imaginest\nThou art beyond the centre, where I grasped\nThe hair of the fell worm who mines the world.',note:'Virgil climbs down Lucifer’s body, passes the centre of the earth, and turns upward. The way out lies through the lowest point.',image:'lucifer',mode:'blink',action:'CLIMB TOWARD THE LIGHT →'},
 {title:'CANTO XXXIV · THE ASCENT',verse:'',note:'Through a narrow passage, Virgil leads you upward. The cold wind dies away. Above, an opening appears in the darkness.',image:'ascentCavern',mode:'blink',action:'EMERGE INTO THE NIGHT →'},
 {title:'CANTO XXXIV · THE STARS',verse:'And thence we came forth to rebehold the stars.',note:'After the long ascent, the night sky opens above you. The descent is over. The journey is not.',image:'stars',mode:'blink',action:'BEGIN AGAIN ↺'}
];

const plainLanguage = ["The forest is so terrifying that death seems only slightly worse.", "I cannot explain how I entered the forest. I was so sleepy that I strayed from the right path.", "Halfway through life, I found myself in a dark forest because I had lost the right path.", "I reached the foot of a mountain where the valley ended.", "Just as I began climbing, a swift, agile panther appeared.", "The lion seemed to approach me with its head raised, ravenously hungry.", "A thin she-wolf appeared, seemingly burdened with every kind of hunger.", "Like someone who gains eagerly and then loses what they have gained…", "Have mercy on me.", "Give up all hope, everyone who enters here!", "Sighs, cries and lamentations echoed through the air, where no stars could be seen.", "An elderly, white-haired man approached us in a boat.", "The sorrowful earth released a gust of wind and flashed with red light.", "There were no cries of pain, only sighs that made the eternal air tremble.", "We reached a noble castle surrounded by seven high walls.", "Minos stands snarling, examining the sins of those who enter.", "The number of times he wraps his tail around himself indicates how far down the soul must go.", "An endless storm violently sweeps the souls along.", "Love, which quickly takes hold of a gentle heart, made this man fall in love with my beauty.", "Why do you hoard? Why do you waste?", "They returned around the dark circle, each group moving toward the opposite point.", "There were no green leaves, only dark-colored foliage.", "Why are you tearing me apart?", "We were once human, but now we have become trees.", "Like a frog with its mouth above the water as it croaks…", "The ruler of this sorrowful kingdom rose out of the ice from the middle of his chest.", "If he was once as beautiful as he is now ugly…", "I was astonished when I saw three faces on his head!", "Virgil tells me I still think I am on the other side of the earth’s center, where he grasped Lucifer’s hair.", "", "From there, we emerged to see the stars again."];
const accents = {0:"death",2:"dark",6:"hungerings",9:"hope",10:"starless",12:"vermilion",17:"hurricane",22:"mangle",26:"hideous"};
let revealTimer, revealAnimation;
function resetReveal(){clearTimeout(revealTimer);if(revealAnimation){revealAnimation.cancel();revealAnimation=null;}const group=$("interpretation");group.classList.remove("revealed");group.setAttribute("aria-hidden","true");}
function renderVerse(s){const el=$("poem");el.replaceChildren();el.hidden=!s.verse;const word=accents[current];const pos=word?s.verse.indexOf(word):-1;if(pos<0){el.textContent=s.verse;return;}el.append(document.createTextNode(s.verse.slice(0,pos)));const span=document.createElement("span");span.className="verse-accent";span.textContent=word;el.append(span,document.createTextNode(s.verse.slice(pos+word.length)));}
function revealReading(s){resetReveal();const d=$("description"),p=$("plainLanguage");p.textContent=plainLanguage[current];p.hidden=!p.textContent;d.textContent=s.note;const group=$("interpretation");const sceneIndex=current;revealTimer=setTimeout(()=>{if(current!==sceneIndex||busy)return;group.classList.add("revealed");group.removeAttribute("aria-hidden");if(!reduced()&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){revealAnimation=group.animate([{opacity:0},{opacity:1}],{duration:250,easing:'linear'});}},s.verse?1000:0);}

let current = -1, busy = false, soundOn = true, visiblePanel = 0;
const panels = [$('sceneA'), $('sceneB')];
panels[0].style.backgroundImage = `url('assets/images/${images.wood}')`;
const soundFiles = {leopard:$('leopardSound'),lion:$('lionSound'),'she-wolf':$('wolfSound')};
function reduced(){return $('reduced').checked}
function setEyes(closed){$('eyes').classList.toggle('closed',closed)}
function playSafe(audio){if(!soundOn || !audio)return;audio.currentTime=0;audio.play().catch(()=>{});}
// All environmental audio is mixed by scene, never by an arbitrary timeout.
const environment = ['ambient','hellAmbient','soulsWailing','acheron','storm-wind','stone-grinding','souls-in-pain','dark-forest','tree-creaking','icy-wind','low-rumble','night-ambience','gentle-breeze'];
const mix = {ambient:.27,hellAmbient:.23,soulsWailing:.55,acheron:.35};
const fadeJobs = new Map();
function fadeAudio(id,target,ms=1200){
 const a=$(id); if(!a)return;
 const previous=fadeJobs.get(id);if(previous)cancelAnimationFrame(previous);
 target=soundOn?target:0;
 if(target>0){a.loop=true;a.play().catch(()=>{});}
 const from=a.volume, started=performance.now();
 const step=(now)=>{
  const t=Math.min(1,(now-started)/Math.max(ms,1));
  a.volume=Math.max(0,Math.min(1,from+(target-from)*t));
  if(t<1)fadeJobs.set(id,requestAnimationFrame(step));
  else{fadeJobs.delete(id);if(target===0){a.pause();a.currentTime=0;}}
 };
 fadeJobs.set(id,requestAnimationFrame(step));
}
function syncSceneAudio(index,instant=false){
 if(!soundOn)return;
 const title=scenes[Math.max(0,index)]?.title||'';
 const targets=Object.fromEntries(environment.map(id=>[id,0]));
 if(index<=9)targets.ambient=mix.ambient;
 else if(title.includes('VESTIBULE')){targets.hellAmbient=.15;targets.soulsWailing=.55;}
 else if(title.includes('ACHERON')){targets.hellAmbient=.10;targets.acheron=.35;targets.soulsWailing=.30;}
 else if(title.includes('EARTHQUAKE')){targets.hellAmbient=.10;}
 else if(title.includes('LIMBO')||title.includes('NOBLE CASTLE')){targets.hellAmbient=.055;}
 else if(title.includes('MINOS')||title.includes('JUDGMENT')||title.includes('LUSTFUL')||title.includes('FRANCESCA')){if(title.includes('MINOS')||title.includes('JUDGMENT')){targets.hellAmbient=.18;targets.soulsWailing=.18;}else{targets['storm-wind']=.55;targets.soulsWailing=.18;}}
  else if(title.includes('AVARICIOUS')||title.includes('ENDLESS RETURN')){targets['stone-grinding']=.55;targets['souls-in-pain']=.24;}
  else if(title.includes('WOOD OF THE SUICIDES')||title.includes('BLEEDING TREE')||title.includes('VOICE IN THE WOOD')){targets['dark-forest']=.35;targets['tree-creaking']=.22;}
  else if(title.includes('COCYTUS')||title.includes('SOMETHING IN THE ICE')||title.includes('EMPEROR OF HELL')||title.includes('THREE FACES')||title.includes('THE PASSAGE')){targets['icy-wind']=.50;targets['low-rumble']=.25;}
  else if(title.includes('THE ASCENT')){targets['night-ambience']=.11;}
  else if(title.includes('THE STARS')){targets['night-ambience']=.38;targets['gentle-breeze']=.18;}
 else targets.hellAmbient=.20;
 for(const id of environment)fadeAudio(id,targets[id],instant?180:1400);
 if(title.includes('EARTHQUAKE')){const q=$('quake');q.loop=false;q.volume=.82;playSafe(q);}
}
function ambient(){syncSceneAudio(Math.max(0,current),true)}
function footsteps(on){const a=$('steps');if(!on || !soundOn){a.pause();a.currentTime=0;return}a.volume=.32;a.loop=true;playSafe(a)}
function animalSound(key){const a=soundFiles[key];if(!a || !soundOn)return;a.volume=.78;playSafe(a)}
const effects=['wind-gust','boulder-impact','branch-snap','ice-cracking'];
function playEffect(id){const a=$(id);if(!a||!soundOn)return;a.loop=false;a.volume=id==='branch-snap'?.85:.65;playSafe(a)}
function stopEffects(){effects.forEach(id=>{const a=$(id);a.pause();a.currentTime=0})}
function stopQuake(){const q=$('quake');q.pause();q.currentTime=0;}
function stopAnimals(){Object.values(soundFiles).forEach(a=>{a.pause();a.currentTime=0})}
function setImage(key){const incoming=1-visiblePanel;const next=panels[incoming];next.style.backgroundImage=`url('assets/images/${images[key]||images.wood}')`;next.classList.remove('walking','retreating');next.classList.add('active');panels[visiblePanel].classList.remove('active','walking','retreating');visiblePanel=incoming}
async function shut(){document.body.classList.add('transitioning');setEyes(true);await wait(reduced()?75:950)}
async function open(){setEyes(false);await wait(reduced()?75:950);document.body.classList.remove('transitioning')}
function showScene(){const s=scenes[current];$('sceneLocation').textContent=s.title;renderVerse(s);revealReading(s);$('action').textContent=s.action;$('action').disabled=false;$('progress').textContent=`${current+1} / ${scenes.length}`;document.body.classList.toggle('dark-reading',s.mode==='opening');$('reading').classList.remove('travelling');busy=false}
async function walkTo(scene){footsteps(true);panels[visiblePanel].classList.add(scene.mode==='retreat'?'retreating':'walking');await wait(reduced()?120:2350);footsteps(false);await shut();setImage(scene.image);await wait(reduced()?20:180);await open();if(scene.sound)animalSound(scene.sound);if(scene.effect)playEffect(scene.effect)}
async function blinkTo(scene){await shut();setImage(scene.image);await wait(reduced()?20:180);await open();if(scene.sound)animalSound(scene.sound);if(scene.effect)playEffect(scene.effect)}
// An opening glimpse is visual only: the poem is read on pure black, at the reader's pace.
async function glimpse(blurAmount, duration=1350){
 document.body.classList.add('transitioning');
 document.body.classList.remove('dark-reading');
 document.body.style.setProperty('--opening-blur', `${blurAmount}px`);
 document.body.classList.add('opening-glimpse');
 await open();
 await wait(reduced()?150:duration);
 await shut();
 document.body.classList.remove('opening-glimpse');
 document.body.classList.add('dark-reading');
}
async function advance(){
 if(busy)return;
 if(current===scenes.length-1){location.reload();return}
 busy=true;$('action').disabled=true;$('reading').classList.add('travelling');resetReveal();stopAnimals();stopEffects();if(current>=0 && scenes[current].title.includes('EARTHQUAKE')){stopQuake(); for(const id of environment)fadeAudio(id,0,350); await wait(reduced()?100:1000);}
 const next=current+1,scene=scenes[next];
 // The branch breaks at the instant of the reader's action, before the blink.
 if(current>=0 && scenes[current].title.includes('WOOD OF THE SUICIDES'))playEffect('branch-snap');
 // Crossing the gate: the familiar forest falls silent before the eyes close.
 if(next===10){fadeAudio('ambient',0,900);await wait(reduced()?90:1000);}
 if(next===1){await shut();await glimpse(9,1200);await open()}
 else if(next===2){await shut();await glimpse(3,1550);document.body.classList.remove('dark-reading','opening-glimpse','blurry');setImage('wood');await open()}
 else if(scene.mode==='travel'||scene.mode==='retreat'){await walkTo(scene)}
 else{if(scene.title.includes('LIMBO')){await shut();await wait(reduced()?150:1750);setImage(scene.image);await open();}else{await blinkTo(scene)}}
 current=next;showScene();syncSceneAudio(current);
 document.body.classList.toggle('earth-reversed',scene.title.includes('THE PASSAGE')); if(scene.title.includes('LUSTFUL')||scene.title.includes('FRANCESCA'))playEffect('wind-gust');
}
$('begin').addEventListener('click',async()=>{
 if(busy)return;
 busy=true;
 $('landing').hidden=true;$('reading').hidden=false;$('hud').hidden=false;
 document.body.classList.add('transitioning','dark-reading');
 setEyes(true);ambient();
 await wait(reduced()?100:650);
 await glimpse(19,1700);
 current=0;
 await open();showScene();
});
$('action').addEventListener('click',advance);
$('sound').addEventListener('click',()=>{soundOn=!soundOn;$('sound').textContent=soundOn?'SOUND ON':'SOUND OFF';$('sound').setAttribute('aria-pressed',String(soundOn));if(soundOn)syncSceneAudio(Math.max(0,current),true);else{for(const id of environment){const job=fadeJobs.get(id);if(job)cancelAnimationFrame(job);fadeJobs.delete(id);$(id).pause();$(id).currentTime=0;}$('quake').pause();$('quake').currentTime=0;footsteps(false);stopAnimals();stopEffects()}});
