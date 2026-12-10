// Datos de demostración: sustituye o amplía estas listas con información propia.
const characters = [
  {name:'Yuri Lowell',role:'Espadachín · Protagonista',icon:'Y',image:'Imagen/Yuri.jpg',profile:'Un joven de los barrios bajos de Zaphias que busca hacer justicia a su manera. Su estilo versátil le permite luchar tanto en tierra como en el aire.',weapon:'Espada',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Azure Edge','Destruction Field','Guardian Field']},
  {name:'Estellise Sidos Heurassein',role:'Espadachina · Apoyo',icon:'E',image:'Imagen/Estelle.png',profile:'Una joven noble que abandona el castillo para descubrir el mundo. Combina técnicas de espada con artes curativas.',weapon:'Espada / Artes',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['First Aid','Curing','Nightingale']},
  {name:'Flynn Scifo',role:'Caballero · Espadachín',icon:'F',image:'Imagen/Flynn.jpeg',profile:'Caballero imperial y amigo de la infancia de Yuri. Su disciplina y determinación guían su estilo de combate.',weapon:'Espada',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Sonic Thrust','Beast','First Aid']},
  {name:'Repede',role:'Compañero · Velocidad',icon:'R',image:'Imagen/Repede.jpg',profile:'El leal compañero canino de Yuri. Ágil y astuto, ataca con su daga mientras mantiene la pipa entre los dientes.',weapon:'Daga',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Hell Hound','Lightning Dog','Sonic Dog']},
  {name:'Rita Mordio',role:'Erudita · Artes místicas',icon:'R',image:'Imagen/Rita.jpg',profile:'Una investigadora brillante y apasionada por los blastia. Destaca por su potente repertorio de artes mágicas.',weapon:'Libro',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Fire Ball','Spread','Stone Blast']},
  {name:'Raven',role:'Arquero · Apoyo',icon:'R',image:'Imagen/Raven.jpg',profile:'Un arquero despreocupado de pasado misterioso. Sus ataques a distancia y artes de apoyo le dan flexibilidad.',weapon:'Arco',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Serpent','Rain','Love Shot']},
  {name:'Judith',role:'Luchadora · Lanza',icon:'J',image:'Imagen/Judith.jpg',profile:'Una viajera enigmática que lucha con una lanza y puede encadenar ataques aéreos con gran movilidad.',weapon:'Lanza',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Moonbeam','Crescent Moon','Demonic Chaos']},
  {name:'Karol Capel',role:'Luchador · Aventurero',icon:'K',image:'Imagen/Karol.png',profile:'Un joven cazador de monstruos que busca encontrar su valor y un lugar al que pertenecer.',weapon:'Martillo / hacha',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Destruction','Nice Recovery','Dragon Upper']},
  {name:'Patty Fleur',role:'Pirata · Exploradora',icon:'P',image:'Imagen/Patty.jpg',profile:'Una intrépida pirata que busca pistas sobre su pasado. Su estilo de combate cambia para adaptarse a la situación.',weapon:'Daga',stats:{HP:'—',TP:'—',Ataque:'—',Defensa:'—'},arts:['Aqua Sweep','Critical Moment','Form Change']}
];
const arts = [...(window.guideArts || [])];
const artsLearning = window.artsLearning || [];
const skills = window.guideSkills || [];
const normalizeArteName = value => String(value).toLocaleLowerCase('en').replace(/ghoft/g, 'ghost').replace(/[^a-z0-9]/g, '');

artsLearning.forEach(info => {
  const type = info.type === 'Estallido' && info.activation === 'Special' ? 'Mística' : info.type;
  const existing = arts.find(art => art.character === info.character && normalizeArteName(art.name) === normalizeArteName(info.name));
  if (existing) existing.type = type;
  else arts.push({name:info.name,character:info.character,type,tp:'',attribute:'',baseArte:'',skill:'',uses:'',description:''});
});
const alteredArteData = window.alteredArteData || [];
alteredArteData.forEach(info => {
  const existing = arts.find(art => art.character === info.character && normalizeArteName(art.name) === normalizeArteName(info.name));
  if (existing) {
    existing.type = 'Alterada';
    existing.baseArte = info.baseArte;
    existing.skill = info.requiredSkills;
    existing.sourceObtainedFrom = info.obtainedFrom;
    existing.alteredArteSource = 'GameFAQs 2023';
  } else {
    arts.push({name:info.name,character:info.character,type:'Alterada',tp:'',attribute:'',baseArte:info.baseArte,skill:info.requiredSkills,uses:'',description:'',sourceObtainedFrom:info.obtainedFrom,alteredArteSource:'GameFAQs 2023'});
  }
});

const weapons = window.guideWeapons || [];
const normalizeWeaponName = value => String(value).toLocaleLowerCase('en')
  .replace(/\u00ee\u00b1/g, 'alpha')
  .replace(/\u00ee\u00b2/g, 'beta')
  .replace(/α/g, 'alpha')
  .replace(/β/g, 'beta')
  .replace(/[^a-z0-9]/g, '');
const weaponSkillAliases = new Map([
  ['Asura +1', ['Asura +1α', 'Asura +1β']],
  ['Basilard +1', ['Basilard +1α', 'Basilard +1β']],
  ['Celtis +1', ['Celtis +1α', 'Celtis +1β']],
  ['Kurama +1', ['Kurama +1α', 'Kurama +1β']],
  ['Star Rod +1', ['Star Rod +1α', 'Star Rod +1β']],
  ['Tabar +1', ['Tabar +1α', 'Tabar +1β']],
  ['Dragoon Tooth', ['Dragon Tooth']],
  ['Minotaurus', ['Minotauros']],
  ['Minotaurus +1', ['Minotauros +1']],
  ['Perfect Greeen +1α', ['Perfect Green +1α']],
  ['Perfect Greeen +1β', ['Perfect Green +1β']],
  ['Psychadelica', ['Psychedelica']],
  ['Psychadelica +1', ['Psychedelica +1α', 'Psychedelica +1β']],
  ['Spiner Ripper +1', ['Spine Ripper +1']],
  ['Takemikzuchi: Flare +1α', ['Takemikazuchi: Flare +1α']],
  ['Takemikzuchi: Flare +1β', ['Takemikazuchi: Flare +1β']],
  ['Unicord Horn', ['Unicorn Horn']],
  ['Unicord Horn +1α', ['Unicorn Horn +1α']],
  ['Unicord Horn +1β', ['Unicorn Horn +1β']],
  ['Unicorn +1α', ['Unicorn Horn +1α']],
  ['Unicorn Horn +1', ['Unicorn Horn +1α', 'Unicorn Horn +1β']],
  ['Wrath Bringer: Glasya Bolas', ['Wrath Bringer: Glasya Labolas']]
].map(([source, targets]) => [normalizeWeaponName(source), targets.map(normalizeWeaponName)]));
const skillCharacterNames = {'Yuri Lowell':'Yuri','Karol Capel':'Karol','Rita Mordio':'Rita'};
const weaponSkillIndex = new Map(weapons.map(weapon => [weapon, new Map()]));
skills.forEach(skill => {
  if (!skill.acquisition) return;
  const character = skillCharacterNames[skill.character] || skill.character;
  skill.acquisition.split(/,\s*/).forEach(sourceName => {
    const sourceKey = normalizeWeaponName(sourceName);
    if (['default','sidequest','startswiththisskill'].includes(sourceKey)) return;
    const targetNames = weaponSkillAliases.get(sourceKey) || [sourceKey];
    weapons.forEach(weapon => {
      if (!weapon.characters.includes(character) || !targetNames.includes(normalizeWeaponName(weapon.name))) return;
      const perCharacter = weaponSkillIndex.get(weapon);
      if (!perCharacter.has(character)) perCharacter.set(character, new Set());
      const skillLabel = targetNames.length > 1 ? `${skill.name} (variante α/β no especificada en la guía 2009)` : skill.name;
      perCharacter.get(character).add(skillLabel);
    });
  });
});
weapons.forEach(weapon => {
  weapon.learnedSkills = [...weaponSkillIndex.get(weapon)].map(([character, names]) => `${character}: ${[...names].join(', ')}`);
  weapon.skillSearchText = weapon.learnedSkills.join(' ');
});
const quests=[['El gremio y sus miembros','Revisa las pistas del gremio y vuelve a visitar a sus integrantes a medida que avanza la historia.','GREMIO'],['Recuerdos de Zaphias','Explora la capital y conversa con sus habitantes después de los hitos principales.','ZAPHIAS'],['Investigación de blastia','Habla con Rita en distintos lugares para seguir sus investigaciones.','PERSONAJES'],['Historias del grupo','Regresa a ciudades anteriores y busca escenas nuevas al avanzar la aventura.','EVENTOS']];
const labels={inicio:'INICIO',personajes:'PERSONAJES',artes:'ARTES',habilidades:'HABILIDADES',armas:'ARMAS',misiones:'MISIONES SECUNDARIAS'};
function setView(view){document.querySelectorAll('.view').forEach(x=>x.classList.add('hidden'));document.getElementById('view-'+(view==='inicio'?'home':view)).classList.remove('hidden');document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===view));document.getElementById('crumb').textContent=labels[view]||'INICIO';window.scrollTo(0,0)}
document.querySelectorAll('[data-view]').forEach(x=>x.addEventListener('click',()=>setView(x.dataset.view)));
function showCharacter(index){const c=characters[index];document.querySelectorAll('.character-row').forEach((el,i)=>el.classList.toggle('selected',i===index));document.getElementById('character-detail').innerHTML=`<div class="detail-head"><div class="detail-portrait"><img class="portrait-image portrait-image--${c.image === 'Imagen/Repede.jpg' ? 'repede' : ''}" src="${c.image}" alt="Rostro de ${c.name}" loading="lazy"></div><div><h2>${c.name}</h2><p>${c.role}</p></div></div><div class="detail-block"><h3>PERFIL</h3><p>${c.profile}</p></div><div class="detail-block"><h3>ESTADÍSTICAS</h3><div class="stat-row">${Object.entries(c.stats).map(([k,v])=>`<div class="stat"><small>${k.toUpperCase()}</small><b>${v}</b></div>`).join('')}</div></div><div class="detail-block"><h3>ARMA PREFERIDA</h3><p>${c.weapon}</p></div><div class="detail-block"><h3>ARTES DESTACADAS</h3><p>${c.arts.join('　·　')}</p></div><p class="data-note">Ficha base para tus notas. Completa estadísticas y progresión con tus propios datos.</p>`}
const characterList=document.getElementById('character-list');characters.forEach((c,i)=>{const b=document.createElement('button');b.className='character-row';b.innerHTML=`<span class="character-portrait"><img class="portrait-image portrait-image--${c.image === 'Imagen/Repede.jpg' ? 'repede' : ''}" src="${c.image}" alt="" loading="lazy"></span><span><b>${c.name}</b><small>${c.role.split(' · ')[0]}</small></span>`;b.onclick=()=>showCharacter(i);characterList.appendChild(b)});showCharacter(0);
function escapeHtml(value){return String(value ?? '').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function getAcquisition(art){
  if (art.alteredArteSource === 'GameFAQs 2023') {
    const source = art.sourceObtainedFrom === 'N/A' ? 'Fuente de obtención no indicada' : `Se obtiene de ${art.sourceObtainedFrom}`;
    const requiredSkill = art.skill === 'N/A' ? 'no requiere habilidad' : `requiere ${art.skill}`;
    return `Arte base: ${art.baseArte}; ${requiredSkill}. ${source}.`;
  }
  const learning=artsLearning.find(info=>info.character===art.character&&normalizeArteName(info.name)===normalizeArteName(art.name));
  if(learning?.type==='Alterada'&&learning.activation){
    const baseArte=arts.find(candidate=>candidate.character===art.character&&normalizeArteName(candidate.name)===normalizeArteName(art.baseArte));
    const isSpell=baseArte?.type==='Mágica'||baseArte?.type==='Mística';
    const mastery=learning.name==='Dhaos Blast'?'':' Se domina tras '+(isSpell?'50 usos.':'100 usos (50 si es un arte mágico).');
    return `${learning.activation}.${mastery}`;
  }
  if((learning?.type==='Estallido'||learning?.type==='Mística')&&learning.activation){
    const arteType=learning.activation==='Special'?'Arte mística':'Arte de estallido';
    const skills=learning.activation==='None'?'no requiere una habilidad adicional':`requiere ${learning.activation}`;
    return `${arteType}: se activa durante Over Limit y ${skills}.`;
  }
  if(learning?.requirement){
    if(learning.requirement==='None') return 'Disponible desde el inicio.';
    const levelRequirement=learning.requirement.match(/^Level (\d+),?\s*(.*)$/);
    if(levelRequirement){
      const details=levelRequirement[2].replace(/^with /i,'con ').replace(/(.+) used (\d+)\+ times/i,'$1: $2+ usos').replace(/ & /g,' y ');
      return `Nivel ${levelRequirement[1]}${details?`; ${details}`:''}.`;
    }
    if(learning.requirement==='Sub-Event') return 'Se obtiene en un evento secundario; consulta el texto de la guía para los pasos.';
    return learning.requirement;
  }
  if(art.type==='Base') return 'Se aprende al subir de nivel; esta guía no especifica el nivel.';
  if(art.type==='Alterada' && art.baseArte && art.skill && art.uses) return `Usa ${art.baseArte} con la habilidad ${art.skill} ${art.uses} veces.`;
  if(art.baseArte || art.skill) return [art.baseArte && `Arte base: ${art.baseArte}`,art.skill && `Habilidad: ${art.skill}`,art.uses && `Usos: ${art.uses}`].filter(Boolean).join(' · ');
  if(art.type==='Estallido') return 'Se activa durante Over Limit; la guía indica que ciertas habilidades pueden modificarla.';
  if(art.type==='Mística') return 'Se activa durante Over Limit de nivel 4 usando un arte arcana, según la guía.';
  return 'La guía no indica cómo se obtiene.';
}
function renderArts(){
  const character=document.getElementById('arts-character').value;
  const type=document.getElementById('arts-type').value;
  const query=document.getElementById('search').value.trim().toLocaleLowerCase('es');
  const filtered=arts.filter(art=>{
    const matchesCharacter=!character||art.character===character;
    const matchesType=!type||art.type===type;
    const matchesQuery=!query||Object.values(art).join(' ').toLocaleLowerCase('es').includes(query);
    return matchesCharacter&&matchesType&&matchesQuery;
  });
  document.getElementById('arts-count').textContent=`${filtered.length} ARTES`;
  document.getElementById('arts-table').innerHTML=filtered.map(art=>`<tr><td>${escapeHtml(art.name)}</td><td>${escapeHtml(art.character)}</td><td><span class="tag">${escapeHtml(art.type)}</span></td><td>${escapeHtml(art.tp||'—')}</td><td>${escapeHtml(art.attribute||'—')}</td><td>${escapeHtml(getAcquisition(art))}</td><td>${escapeHtml(art.description||'—')}</td></tr>`).join('')||'<tr><td colspan="7">No se encontraron artes.</td></tr>';
}
const artCharacters=[...new Set(arts.map(art=>art.character))].sort((a,b)=>a.localeCompare(b,'es'));
const artTypes=[...new Set(arts.map(art=>art.type))];
artCharacters.forEach(name=>document.getElementById('arts-character').insertAdjacentHTML('beforeend',`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`));
artTypes.forEach(name=>document.getElementById('arts-type').insertAdjacentHTML('beforeend',`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`));
document.getElementById('arts-character').addEventListener('change',renderArts);
document.getElementById('arts-type').addEventListener('change',renderArts);
renderArts();
function renderSkills(){
  const character=document.getElementById('skills-character').value;
  const category=document.getElementById('skills-category').value;
  const query=document.getElementById('search').value.trim().toLocaleLowerCase('es');
  const filtered=skills.filter(skill=>{
    const matchesCharacter=!character||skill.character===character;
    const matchesCategory=!category||skill.category===category;
    const matchesQuery=!query||Object.values(skill).join(' ').toLocaleLowerCase('es').includes(query);
    return matchesCharacter&&matchesCategory&&matchesQuery;
  });
  const uniqueSkills=new Set(filtered.map(skill=>skill.name)).size;
  document.getElementById('skills-count').textContent=`${uniqueSkills} HABILIDADES · ${filtered.length} FICHAS`;
  const emptyMessage=skills.length?'No se encontraron habilidades.':'La guía ToV_DE_skill_guide.txt está vacía; agrega su contenido para cargar las habilidades.';
  document.getElementById('skills-table').innerHTML=filtered.map(skill=>`<tr><td><span class="tag">${escapeHtml(skill.category||'—')}</span></td><td>${escapeHtml(skill.name||'')}</td><td>${escapeHtml(skill.character||'—')}</td><td>${escapeHtml(skill.sp||'—')}</td><td>${escapeHtml(skill.lp||'—')}</td><td>${escapeHtml(skill.symbolPoints||'—')}</td><td>${escapeHtml(skill.effect||skill.description||'—')}</td><td>${escapeHtml(skill.acquisition||skill.obtain||'—')}</td></tr>`).join('')||`<tr><td colspan="8">${escapeHtml(emptyMessage)}</td></tr>`;
}
const skillCharacters=[...new Set(skills.map(skill=>skill.character).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
const skillCategories=[...new Set(skills.map(skill=>skill.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
skillCharacters.forEach(name=>document.getElementById('skills-character').insertAdjacentHTML('beforeend',`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`));
skillCategories.forEach(name=>document.getElementById('skills-category').insertAdjacentHTML('beforeend',`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`));
document.getElementById('skills-character').addEventListener('change',renderSkills);
document.getElementById('skills-category').addEventListener('change',renderSkills);
renderSkills();
function renderWeapons(){
  const character=document.getElementById('weapons-character').value;
  const category=document.getElementById('weapons-category').value;
  const query=document.getElementById('search').value.trim().toLocaleLowerCase('es');
  const filtered=weapons.filter(weapon=>{
    const matchesCharacter=!character||weapon.characters.includes(character);
    const matchesCategory=!category||weapon.category===category;
    const matchesQuery=!query||Object.values(weapon).flat().join(' ').toLocaleLowerCase('es').includes(query);
    return matchesCharacter&&matchesCategory&&matchesQuery;
  });
  document.getElementById('weapons-count').textContent=`${filtered.length} ARMAS`;
  document.getElementById('weapons-table').innerHTML=filtered.map(weapon=>`<tr><td>${escapeHtml(weapon.name)}</td><td><span class="tag">${escapeHtml(weapon.category)}</span></td><td>${escapeHtml(weapon.characters.join(', ')||'—')}</td><td>${escapeHtml(weapon.location)}</td><td>${weapon.learnedSkills.length?weapon.learnedSkills.map(entry=>`<div>${escapeHtml(entry)}</div>`).join(''):'No registrada en la guía de habilidades (2009).'}</td></tr>`).join('')||'<tr><td colspan="5">No se encontraron armas.</td></tr>';
}
const weaponCharacters=[...new Set(weapons.flatMap(weapon=>weapon.characters))].sort((a,b)=>a.localeCompare(b,'en'));
weaponCharacters.forEach(name=>document.getElementById('weapons-character').insertAdjacentHTML('beforeend',`<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`));
document.getElementById('weapons-character').addEventListener('change',renderWeapons);
document.getElementById('weapons-category').addEventListener('change',renderWeapons);
renderWeapons();
document.getElementById('quests-list').innerHTML=quests.map(q=>`<article class="quest-card-row"><span class="quest-symbol">◇</span><div><h3>${q[0]}</h3><p>${q[1]}</p></div><small>${q[2]}</small></article>`).join('');
document.getElementById('search').addEventListener('input',e=>{const q=e.target.value.trim().toLocaleLowerCase('es');renderArts();renderSkills();renderWeapons();if(!q)return;const i=characters.findIndex(c=>c.name.toLocaleLowerCase('es').includes(q));if(i>=0){setView('personajes');showCharacter(i);return}if(arts.some(a=>Object.values(a).join(' ').toLocaleLowerCase('es').includes(q))){setView('artes');return}if(skills.some(skill=>Object.values(skill).join(' ').toLocaleLowerCase('es').includes(q))){setView('habilidades');return}if(weapons.some(a=>Object.values(a).flat().join(' ').toLocaleLowerCase('es').includes(q))){setView('armas');return}if(quests.some(a=>a.join(' ').toLocaleLowerCase('es').includes(q)))setView('misiones')});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.getElementById('search').focus()}if(e.key==='Escape')document.getElementById('search').blur()});
document.querySelectorAll('.filter-chip').forEach(chip=>chip.addEventListener('click',()=>{chip.parentElement.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('selected'));chip.classList.add('selected')}));
