const state={letters:{}},screens=[...document.querySelectorAll('.screen')],$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let currentEnv=null;
const dilemmas=[
['Pour une soirée parfaite','🕯️ Film, plaid et calme','🌃 Sortie jusqu’à pas d’heure'],
['Pour communiquer','💬 Des messages','📞 Un appel qui dure'],
['Pour voyager','🏝️ Mer et soleil','🏔️ Nature et montagne'],
['En amour','🔥 Une passion intense','🤍 Une complicité paisible'],
['Pour être séduite','💌 De beaux mots','🌷 Des petites attentions'],
['Ton dimanche idéal','🥐 Brunch tranquille','🎢 Journée improvisée']
];
$('#dilemmas').innerHTML=dilemmas.map((d,i)=>`<div class="dilemma"><b>${d[0]}</b><div class="choices"><button data-k="d${i}" data-v="${d[1]}">${d[1]}</button><button data-k="d${i}" data-v="${d[2]}">${d[2]}</button></div></div>`).join('');
const qs={
fun:['Si tu pouvais avoir un talent instantanément, ce serait lequel ?','Quel est ton talent inutile mais impressionnant ?','Quelle est ta plus grande excuse pour annuler un plan ?'],
perso:['Qu’est-ce que les gens comprennent rarement de toi au premier abord ?','De quoi es-tu particulièrement fière ?','Quel petit détail peut instantanément améliorer ta journée ?'],
coeur:['Qu’est-ce qui te fait te sentir vraiment appréciée ?','Quelle est ta définition d’une connexion sincère ?','Qu’est-ce qui est indispensable pour construire une relation saine ?']
};
function toast(m){let t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),1900)}
function collect(){$$('[data-k]').forEach(e=>{if(e.tagName!=='BUTTON'&&e.value.trim())state[e.dataset.k]=e.value.trim()});if(currentEnv)state.letters[currentEnv]=$('#letterAnswer').value.trim()}
function show(id){collect();screens.forEach(s=>s.classList.remove('active'));$('#'+id).classList.add('active');$('#bar').style.width=((screens.indexOf($('#'+id))+1)/screens.length*100)+'%';window.scrollTo({top:0,behavior:'smooth'});if(id==='p7')scenario();if(id==='p10')summary()}
$$('.next').forEach(b=>b.addEventListener('click',()=>show(b.dataset.to)));
document.addEventListener('click',e=>{let b=e.target.closest('[data-k][data-v]');if(b){state[b.dataset.k]=b.dataset.v;$$(`[data-k="${b.dataset.k}"]`).forEach(x=>x.classList.remove('selected'));b.classList.add('selected');toast('Choix enregistré ♡');scenario()}});
$$('.env').forEach(b=>b.addEventListener('click',()=>{currentEnv=b.dataset.env;$('#letterQuestion').textContent=qs[currentEnv][Math.floor(Math.random()*qs[currentEnv].length)];$('#letterAnswer').value=state.letters[currentEnv]||'';$('#letter').classList.remove('hidden');$$('.env').forEach(x=>x.classList.toggle('opened',x===b));$('#letter').scrollIntoView({behavior:'smooth',block:'nearest'})}));
$('#saveLetter').addEventListener('click',()=>{state.letters[currentEnv]=$('#letterAnswer').value.trim();toast('Réponse gardée ♡')});
function scenario(){let s=`Ton moment idéal : ${(state.sortie||'une sortie à imaginer').toLowerCase()}, dans un moment ${(state.moment||'à définir').toLowerCase()}.`;if(state.dateSortie)s+=' Date envisagée : '+new Date(state.dateSortie+'T12:00:00').toLocaleDateString('fr-FR')+'.';if(state.ideeSortie)s+=' Et tu proposes : '+state.ideeSortie;$('#scenario').textContent=s}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function summary(){collect();let rows=[['Trois mots','troisMots'],['Ce qui te fait rire','rire'],['Ton petit plaisir','plaisir'],['Tes loisirs','loisirs'],['Ton tempérament','temperament'],['Ton rêve','reve'],...dilemmas.map((d,i)=>[d[0],'d'+i]),['Enveloppe légère','letters.fun'],['Enveloppe personnelle','letters.perso'],['Enveloppe sincère','letters.coeur'],['Ce qui crée l’attachement','attachement'],['Une belle relation','relation'],['La confiance','confiance'],['Ressemblance ou complémentarité','ressemble'],['Une attention importante','attention'],['Le feeling','feeling'],['Sortie idéale','sortie'],['Date envisagée','dateSortie'],['Moment préféré','moment'],['Autre idée de sortie','ideeSortie'],['Ta question pour Nathan','questionNathan'],['Ce que tu voulais raconter','raconter'],['Ton sujet passion','passion'],['Envie de continuer à discuter','suite'],['Envie d’un appel','appel'],['Ton dernier mot','dernierMot']];$('#summary').innerHTML=rows.map(([a,k])=>{let v=k.startsWith('letters.')?state.letters[k.split('.')[1]]:state[k];if(k==='dateSortie'&&v){v=new Date(v+'T12:00:00').toLocaleDateString('fr-FR')}return `<div class="sum ${v?'':'empty'}"><b>${esc(a)}</b><p>${esc(v||'Pas de réponse')}</p></div>`}).join('')}
$('#copy').addEventListener('click',async()=>{collect();let txt=[...$('#summary').children].map(x=>x.innerText.replace('\n',': ')).join('\n');try{await navigator.clipboard.writeText(txt);toast('Réponses copiées ♡')}catch(e){toast('Tu peux faire une capture d’écran ♡')}});
$('#restart').addEventListener('click',()=>location.reload());$('#bar').style.width=(100/screens.length)+'%';
const tease=$('#teaseBtn');let count=0;tease.addEventListener('click',()=>{count++;if(count===1){tease.textContent='Attends, vérification en cours…';toast('Analyse très sérieuse…')}else{$('#chimpReveal').classList.add('show');tease.textContent='Bon, tu as gagné 😂';toast('Surprise débloquée 🐒')}});
$('#music').addEventListener('click',()=>toast('La pause vidéo est prête quand tu veux 🎬'));
