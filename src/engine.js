// ===== DATA =====
const EL = {
  water:{n:'Water',c:'#22a6e3'}, fire:{n:'Fire',c:'#e3262d'}, bolt:{n:'Lightning',c:'#f7b500'},
  nature:{n:'Nature',c:'#1fa03a'}, neutral:{n:'Physical',c:'#f05a22'}
};
const STRONG = {water:['fire'], fire:['nature'], nature:['water'], bolt:['water']};
function elemMult(a, d){
  return 1; // monsters have no types
  if(!STRONG[a]) return 1;
  if(STRONG[a].includes(d)) return 1.35;
  if(STRONG[d] && STRONG[d].includes(a)) return 0.75;
  return 1;
}

const FAM = {
  shell:{n:'Turtle', el:'water', shape:'turtle', base:{hp:79,atk:15,mp:45,spd:8}},
  volt:{n:'Feline', el:'bolt', shape:'cat', base:{hp:71,atk:17,mp:45,spd:14}},
  hound:{n:'Cerberus', el:'fire', shape:'hound', base:{hp:80,atk:15,mp:44,spd:11}},
  drake:{n:'Dragon', el:'fire', shape:'dragon', base:{hp:76,atk:16,mp:44,spd:10}},
  wing:{n:'Avian', el:'neutral', shape:'bird', base:{hp:72,atk:16,mp:46,spd:15}},
  bug:{n:'Insect', el:'nature', shape:'bug', base:{hp:74,atk:15,mp:48,spd:12}},
  dummy:{n:'Training Dummy', el:'neutral', shape:'dummy', base:{hp:50,atk:5,mp:10,spd:4}}
};

// ===== ABILITIES =====
// k: hit | dot | shield | buff | debuff | heal | drain | passive
// t: enemy | self | ally | allE | allA | passive.  mp:[base, per level]
const SK = {
  basic:{n:'Attack', el:'neutral', t:'enemy', k:'hit', mp:[0,0], m:[1,0]},
  devour:{n:'Devour', el:'neutral', t:'enemy', k:'hit', mp:[5,5], m:[1,0], leech:.5, leechL:[.5,.05]},
  souleater:{n:'Soul Eater', el:'neutral', t:'enemy', k:'hit', mp:[8,4], m:[.8,.02], mpAtk:[.4,.01]},
  blast:{n:'Blast', el:'fire', t:'enemy', k:'hit', mp:[16,8], dmg:[22,13], pierce:1},
  furyfist:{n:'Fury Fist', el:'neutral', t:'passive', k:'passive', p:'fury', v:[.12,.03]},
  emberspit:{n:'Ember Spit', el:'fire', t:'enemy', k:'hit', mp:[12,6], dmg:[16,9], burn:[.4,.03], btick:[5,3]},
  double:{n:'Double Attack', el:'neutral', t:'enemy', k:'hit', mp:[14,7], dmg:[11,7], hits:2},
  pounce:{n:'Pounce', el:'neutral', t:'passive', k:'passive', p:'pounce', v:[.05,.01]},
  shock:{n:'Shock', el:'bolt', t:'enemy', k:'hit', mp:[14,7], dmg:[18,10], stun:[.2,.02]},
  bolt:{n:'Bolt', el:'bolt', t:'enemy', k:'hit', mp:[20,12], dmg:[26,13], dbl:.5},
  staticd:{n:'Static Discharge', el:'bolt', t:'enemy', k:'hit', mp:[20,9], dmg:[20,12], stormTick:[14,12], stormTurns:2},
  spark:{n:'Spark', el:'bolt', t:'self', k:'buff', mp:[10,6], buff:'crit', v:[.40,.04], turns:4},
  stormcloud:{n:'Storm Cloud', el:'bolt', t:'enemy', k:'dot', mp:[16,8], dot:'storm', tick:[8,5], turns:3},
  splash:{n:'Splash', el:'water', t:'enemy', k:'hit', mp:[15,8], dmg:[25,13], bubble:1},
  wave:{n:'Wave', el:'water', t:'enemy', k:'hit', mp:[18,8], dmg:[16,9], weaken:[.15,.02]},
  blizzard:{n:'Blizzard', el:'water', t:'enemy', k:'hit', mp:[18,9], dmg:[17,10], stun:[.25,.02]},
  moltencore:{n:'Molten Core', el:'fire', t:'enemy', k:'hit', mp:[24,13], dmg:[32,20], recoil:.3},
  flame:{n:'Flame', el:'fire', t:'enemy', k:'hit', mp:[15,8], dmg:[17,10], burnBonus:.7},
  firewall:{n:'Fire Wall', el:'fire', t:'enemy', k:'hit', mp:[20,9], dmg:[14,8], selfShield:[20,12]},
  burn:{n:'Burn', el:'fire', t:'enemy', k:'dot', mp:[20,9], dot:'burn', tick:[10,6], turns:3},
  poison:{n:'Poison', el:'nature', t:'enemy', k:'dot', mp:[16,8], dot:'poison', tick:[7,4], turns:4},
  leech:{n:'Leech', el:'nature', t:'enemy', k:'hit', mp:[14,7], dmg:[16,9], leech:.5},
  absorb:{n:'Absorb', el:'water', t:'self', k:'buff', mp:[11,6], buff:'absorb', v:[.26,.03], turns:4},
  feedback:{n:'Feedback', el:'neutral', t:'enemy', k:'hit', mp:[12,6], dmg:[13,7], burnmp:[12,6]},
  feed:{n:'Feed', el:'nature', t:'enemy', k:'drain', mp:[14,8], stealHp:[18,11]},
  naturespower:{n:"Nature's Power", el:'nature', t:'enemy', k:'hit', mp:[20,10], dmg:[16,9], missingBonus:1.4},
  aircurrent:{n:'Air Current', el:'neutral', t:'enemy', k:'hit', mp:[14,7], dmg:[16,9], selfevade:[.2,.02]},
  bubble:{n:'Bubble Shield', el:'water', t:'self', k:'shield', mp:[14,7], sh:'bubble', amt:[35,22.5], turns:3},
  lshield:{n:'Lightning Shield', el:'bolt', t:'self', k:'shield', mp:[12,6], sh:'lsh', amt:[22,14], turns:3},
  fshield:{n:'Fire Shield', el:'fire', t:'self', k:'shield', mp:[12,6], sh:'fsh', amt:[45,25], turns:3},
  nshield:{n:'Nature Shield', el:'nature', t:'self', k:'shield', mp:[14,6], sh:'nsh', amt:[28,16], turns:3},
  mshield:{n:'Mana Shield', el:'neutral', t:'self', k:'buff', mp:[10,5], buff:'mshield', v:[.13,.06], turns:4},
  firefocus:{n:'Fire Focus', el:'fire', t:'self', k:'buff', mp:[12,6], buff:'focus', v:[.2,.06], turns:3},
  charge:{n:'Charge', el:'neutral', t:'self', k:'buff', mp:[10,5], buff:'charge', v:[.19,.149], turns:3},
  flicker:{n:'Flicker', el:'neutral', t:'self', k:'buff', mp:[14,6], buff:'evade', v:[.25,.03], turns:3},
  cripple:{n:'Cripple', el:'neutral', t:'enemy', k:'debuff', mp:[24,7], buff:'cripple', v:[.16,.059], turns:3},
  hydrate:{n:'Hydrate', el:'water', t:'self', k:'heal', mp:[14,7], heal:[.2,.03]},
  roots:{n:'Roots', el:'nature', t:'passive', k:'passive', p:'roots', v:[.03,.005]},
  purge:{n:'Purge', el:'water', t:'self', k:'heal', mp:[12,6], heal:[.1,.02], cleanse:1},
  perseverance:{n:'Perseverance', el:'neutral', t:'self', k:'buff', mp:[12,6], buff:'pers', v:[.15,.04], turns:3},
  grounded:{n:'Grounded', el:'neutral', t:'passive', k:'passive', p:'grounded', v:[.3,.03]},
  sweaty:{n:'Sweaty', el:'water', t:'passive', k:'passive', p:'sweaty', v:[.25,.03]},
  thickskin:{n:'Thick Skin', el:'neutral', t:'passive', k:'passive', p:'thick', v:[.08,.015]},
  hardened:{n:'Hardened', el:'neutral', t:'passive', k:'passive', p:'hard', v:[.15,.02]},
  zap:{n:'Zap', el:'bolt', t:'enemy', k:'hit', mp:[8,5], dmg:[14,8]},
  thunder:{n:'Thunder', el:'bolt', t:'enemy', k:'hit', mp:[24,12], dmg:[30,16], stun:[.15,.02]},
  arclightning:{n:'Arc Lightning', el:'bolt', t:'enemy', k:'hit', mp:[18,9], dmg:[12,7], hits:2},
  regrowth:{n:'Regrowth', el:'nature', t:'self', k:'heal', mp:[14,7], hot:[.06,.01], turns:4},
  manaheal:{n:'Mana Heal', el:'water', t:'self', k:'heal', mp:[20,10], heal:[.25,.03]},
  natureswill:{n:"Nature's Will", el:'nature', t:'self', k:'buff', mp:[12,6], buff:'charge', v:[.15,.03], turns:3},
  invuln:{n:'Invulnerability', el:'neutral', t:'self', k:'shield', mp:[30,10], sh:'ash', amt:[999,0], turns:1},
  manashards:{n:'Mana Shards', el:'water', t:'enemy', k:'hit', mp:[16,8], dmg:[18,10], burnmp:[10,5]},
  toxicfumes:{n:'Toxic Fumes', el:'nature', t:'enemy', k:'dot', mp:[18,9], dot:'poison', tick:[9,5], turns:3},
  berserk:{n:'Berserk', el:'neutral', t:'self', k:'buff', mp:[16,8], buff:'charge', v:[.3,.04], turns:3},
  trample:{n:'Trample', el:'neutral', t:'enemy', k:'hit', mp:[12,6], m:[1.1,.05], stun:[.15,.02]},
  camelback:{n:'Camel Back', el:'water', t:'passive', k:'passive', p:'camel', v:[3,1]}
};
const BUFF_N = {fwall:'Fire Wall', pers:'Perseverance', bubble:'Bubble', lsh:'Spark shield', fsh:'Fire shield', nsh:'Leaf shield', mshield:'Mana Shield', absorb:'Absorb', crit:'Spark', focus:'Focus', charge:'Charged', evade:'Evasive', cripple:'Crippled', roots:'Roots', heal:'Heal'};
const lv = (arr,L)=> arr[0]+arr[1]*(L-1);
function skDmg(id,L,m){ const s=SK[id]; return s.dmg? Math.round(lv(s.dmg,L)) : Math.floor(m.atk*(s.m?lv(s.m,L):1)+1e-9); }
function skCost(id,L){ const s=SK[id]; if(!s||!s.mp) return 0; return Math.round(lv(s.mp,L||1)); }
const pct = x=>Math.round(x*100)+'%';
function skillDesc(id, L){
  L=L||1; const s=SK[id];
  const tg={enemy:'one foe', allE:'all foes', self:'itself'}[s.t]||'';
  switch(s.k){
    case 'hit': { let t= s.dmg?`Deals ${Math.round(lv(s.dmg,L))} damage to ${tg}${s.hits?` ×${s.hits}`:''}`:'A basic attack using your monster\'s attack stat';
      if(s.burn) t+=`, ${pct(lv(s.burn,L))} chance to burn`; if(s.stun) t+=`, ${pct(lv(s.stun,L))} chance to stun`;
      if(s.leech) t+=', heals for half the damage'; if(s.mpgain) t+=', restores mana equal to half the damage'; if(s.burnmp) t+=`, burns ${Math.round(lv(s.burnmp,L))} enemy mana`;
      if(s.selfevade) t+=`, then ${pct(lv(s.selfevade,L))} dodge for 2 turns`;
      if(s.pierce) t+=', ignores shields'; if(s.fullBonus) t+=`; +${pct(s.fullBonus)} damage if the foe is at full life`;
      if(s.drainFrac) t+=`, drains foe mana equal to ${pct(s.drainFrac)} of the damage`; if(s.selfCleanse) t+=', and washes off your burn and poison';
      if(s.weaken) t+=`; the foe deals ${pct(lv(s.weaken,L))} less damage for 2 turns`; if(s.recoil) t+=`, but your monster takes ${pct(s.recoil)} of the damage back`;
      if(s.burnBonus) t+=`; +${pct(s.burnBonus)} damage if the foe is burning`; if(s.selfShield) t+=`, then raises a ${Math.round(lv(s.selfShield,L))} fire shield on yourself`;
      if(s.missingBonus) t+='; hits harder the more life your monster is missing';
      return t+'.'; }
    case 'dot': return `${s.dot==='burn'?'Sets a foe on fire':s.dot==='poison'?'Poisons a foe':'Summons a storm over a foe'}: ${Math.round(lv(s.tick,L))} damage each turn for ${s.turns} turns.`;
    case 'shield': return `Absorbs up to ${Math.round(lv(s.amt,L))} damage${s.sh==='bubble'?' from physical, fire and lightning attacks':s.sh==='fsh'?' from fire and physical attacks, and may burn attackers':s.sh==='lsh'?' and zaps attackers':' and heals a little each turn'} for ${s.turns} turns.`;
    case 'buff': return s.buff==='absorb'?`Your mana heals by ${pct(lv(s.v,L))} of any damage taken for the next ${s.turns} turns.` : s.buff==='mshield'?`Mana absorbs ${pct(lv(s.v,L))} of incoming damage for ${s.turns} turns (1 mana per 2 damage).`
      : s.buff==='pers'?`Deals ${pct(lv(s.v,L))} more damage for ${s.turns} turns, doubled while below 40% life.` : s.buff==='charge'?`The next attack deals ${pct(lv(s.v,L))} more damage.` : s.buff==='focus'?`Deals ${pct(lv(s.v,L))} more damage for ${s.turns} turns.` : `${pct(lv(s.v,L))} chance to dodge attacks for ${s.turns} turns.`;
    case 'debuff': return `The foe deals ${pct(lv(s.v,L))} less damage for ${s.turns} turns.`;
    case 'heal': return s.hot?`Regrows ${pct(lv(s.hot,L))} of max life each turn for ${s.turns} turns.`:`Heals ${pct(lv(s.heal,L))} of max life${s.cleanse?' and removes burn, poison, storm and cripple':''}.`;
    case 'drain': return s.stealHp?`Steals ${Math.round(lv(s.stealHp,L))} life from the foe and heals your monster by that much.`:`Steals ${Math.round(lv(s.steal,L))} mana from a foe.`;
    case 'passive': return ({pers:`Deals ${pct(lv(s.v,L))} more damage while below 40% life.`, grounded:`Takes ${pct(lv(s.v,L))} less lightning damage.`,
      sweaty:`Naturally has a ${pct(lv(s.v,L))} resistance to fire and water attacks.`, thick:`Naturally tough, reducing all physical damage taken by ${pct(lv(s.v,L))}.`,
      hard:`Takes ${pct(lv(s.v,L))} less physical damage.`, fury:`Physical attacks deal ${pct(lv(s.v,L))} more damage.`, roots:`Recovers ${pct(lv(s.v,L))} of max life after each of its turns.`, camel:`Regains ${Math.round(lv(s.v,L))} extra mana every turn.`})[s.p];
  }
  return '';
}
const skillDescBase=skillDesc;

// species: id, name, fam, colors [main, accent, light], abilities [start, start, Lv10, Lv20]
const SP = [
  ['tidepip','Tidepip','shell',['#5fb8ff','#2c6fd1','#dff1ff'],['bubble','lshield','wave','roots']],
  ['shellby','Shellby','shell',['#7fd6c2','#2f8f7a','#e6fbf5'],['hydrate','perseverance','blizzard','grounded']],
  ['coraldon','Coraldon','shell',['#ff9fb0','#3f86d8','#fff0f3'],['mshield','firefocus','camelback','pounce']],
  ['brinemaw','Brinemaw','shell',['#6d7fe0','#2a356f','#e6e9ff'],['absorb','splash','purge','sweaty']],
  ['voltkit','Voltkit','volt',['#ffd84d','#3a3a3c','#fff8d6'],['shock','staticd','charge','pounce']],
  ['sparkpaw','Sparkpaw','volt',['#f7a84a','#5b3a8c','#fff1de'],['shock','firefocus','lshield','roots']],
  ['thundra','Thundra','volt',['#b9a7ff','#f5c400','#f3efff'],['stormcloud','purge','cripple','thickskin']],
  ['ampurr','Ampurr','volt',['#9ad7ff','#f7b500','#eef8ff'],['bolt','nshield','spark','sweaty']],
  ['gravelpup','Gravelpup','hound',['#c3a27a','#6e5435','#f5ebdd'],['burn','cripple','fshield','grounded']],
  ['cragmaw','Cragmaw','hound',['#9a9aa3','#4a4a52','#ececf0'],['flicker','poison','burn','thickskin']],
  ['ashfang','Ashfang','hound',['#8f6f5c','#e3262d','#f1e3da'],['blast','furyfist','emberspit','double']],
  ['rubblejaw','Rubblejaw','hound',['#b5c27a','#5d6b2e','#f3f6df'],['moltencore','feed','flame','roots']],
  ['emberling','Emberling','drake',['#ff8a5c','#c23b22','#ffe8dc'],['blast','charge','burn','double']],
  ['scorchet','Scorchet','drake',['#ffb347','#8c2f1c','#fff1dc'],['furyfist','firefocus','emberspit','pounce']],
  ['pyrodrake','Pyrodrake','drake',['#e0475b','#5a1a2a','#ffe3e7'],['firewall','flicker','moltencore','grounded']],
  ['magmaw','Magmaw','drake',['#5c5470','#e3262d','#ecebf2'],['flame','hardened','fshield','thickskin']],
  ['gustling','Gustling','wing',['#8fd3ff','#2a7fb8','#effaff'],['emberspit','leech','blast','double']],
  ['featherby','Featherby','wing',['#ffd1e8','#c2588f','#fff5fa'],['furyfist','bubble','moltencore','roots']],
  ['squallix','Squallix','wing',['#6f8bff','#ffd84d','#eef1ff'],['firewall','flame','fshield','thickskin']],
  ['zephyra','Zephyra','wing',['#e9f2f7','#4fc3e8','#ffffff'],['aircurrent','flicker','charge','pounce']],
  ['mossbug','Mossbug','bug',['#8ed46a','#3d7f2a','#f0fbe8'],['feedback','leech','feed','roots']],
  ['buzzlet','Buzzlet','bug',['#ffd34d','#3a3a3c','#fff8d9'],['double','bubble','pounce','lshield']],
  ['thornet','Thornet','bug',['#b07cd8','#4a2a6a','#f6eefc'],['nshield','poison','naturespower','feedback']],
  ['leafwing','Leafwing','bug',['#5fd3a0','#ff8a5c','#eafff5'],['moltencore','burn','firefocus','thickskin']]
].map(([id,n,fam,col,sk])=>({id,n,fam,col,tw:{},sk}));
const SPI = Object.fromEntries(SP.map(s=>[s.id,s]));
SPI.strawdum={id:'strawdum',n:'Straw Dummy',fam:'dummy',col:['#e2c27a','#8a6a3a','#f6e8c4'],tw:{},sk:['thickskin']};

const MAXLVL = 30, MAXSKL = 10;
const UNLOCK = [1,1,10,20];
// resistance-down effects stack: each cast is its own entry with its own countdown
var STSEQ=0; function stSeq(){ return ++STSEQ; }
function addStack(st,k,v,t,src){ const S=st[k+'S']=(st[k+'S']||[]).filter(x=>x.t>0); S.push({v,t,src,fresh:1,at:stSeq()}); syncStack(st,k); }
function syncStack(st,k){ const S=st[k+'S']||[]; st[k]=S.reduce((a,x)=>Math.max(a,x.t),0); st[k+'V']=S.reduce((a,x)=>a+x.v,0); }
function tickStacks(st){ ['soak','scorch','acid','taunt','zap'].forEach(k=>{ const S=st[k+'S']; if(!S||!S.length) return; S.forEach(x=>{ if(x.fresh) delete x.fresh; else x.t--; }); st[k+'S']=S.filter(x=>x.t>0); syncStack(st,k); }); }
function stageOf(lvl){ return lvl>=20?2:lvl>=10?1:0; }
const STAGE_N = ['Baby','Teen','Adult'];
function slotsOf(lvl){ return lvl>=20?4:lvl>=10?3:2; }
function xpNeed(lvl){ return 40 + lvl*22; }
const PT = {atk:2, hp:8, mp:8};
function statsOf(spId, lvl){
  const b = FAM[SPI[spId].fam].base; const st=[1,1.06,1.12][stageOf(lvl)];
  return {hp:Math.round(b.hp*st), atk:Math.round(b.atk*st), mp:Math.round(b.mp*st), spd:Math.round((b.spd+lvl*0.3)*10)/10};
}
function autoBonus(lvl){ const p=(lvl-1)*5/3; return {atk:Math.round(p*PT.atk), hp:Math.round(p*PT.hp), mp:Math.round(p*PT.mp), spd:0}; }
function autoSkl(spId,lvl){ const o={}; SPI[spId].sk.forEach(id=>o[id]=Math.max(1,Math.min(MAXSKL,Math.floor((lvl+2)/3)))); return o; }
function power(spId,lvl){ const s=statsOf(spId,lvl), b=autoBonus(lvl); return Math.round((s.hp+b.hp)*0.4+(s.atk+b.atk)*3); }

// ===== RNG =====
function rnd(b){
  b.rng = (b.rng + 0x6D2B79F5)|0; let t = b.rng;
  t = Math.imul(t ^ (t>>>15), t|1); t ^= t + Math.imul(t ^ (t>>>7), t|61);
  return ((t ^ (t>>>14))>>>0)/4294967296;
}

// ===== BATTLE =====
function freshSt(){ return {pest:0,pestD:0,burn:0,burnD:0,poison:0,poisonD:0,storm:0,stormD:0,frost:0,frostD:0,fwall:0,stun:0,bubble:0,bubbleHp:0,lsh:0,lshHp:0,fsh:0,fshHp:0,nsh:0,nshHp:0,mshield:0,mshieldV:0,pers:0,persV:0,focus:0,focusV:0,charge:0,chargeV:0,evade:0,evadeV:0,cripple:0,crippleV:0,roots:0,rootsV:0}; }
function makeMon(spId, lvl, extra){
  lvl = Math.max(1, Math.min(MAXLVL, lvl|0));
  const sp = SPI[spId]; const s = statsOf(spId,lvl);
  const bo=(extra&&extra.bonus)||autoBonus(lvl);
  const hp=s.hp+(bo.hp|0), mp=s.mp+(bo.mp|0);
  const skl=Object.assign({}, (extra&&extra.skl&&Object.keys(extra.skl).length)?extra.skl:autoSkl(spId,lvl));
  const o=Object.assign({sp:spId, n:sp.n, lvl, el:FAM[sp.fam].el, maxhp:hp, hp, maxmp:mp, mp, atk:s.atk+(bo.atk|0), spd:s.spd+(+bo.spd||0),
    sk: sp.sk.slice(0, slotsOf(lvl)), st:freshSt()}, extra||{});
  o.fx={rmp:bo.rmp|0, rhp:bo.rhp|0, dflat:bo.dflat|0, tflat:bo.tflat|0, belem:bo.belem|0, bphys:bo.bphys|0, dnat:bo.dnat|0, dwat:bo.dwat|0, dfir:bo.dfir|0, dblt:bo.dblt|0, pblt:bo.pblt|0};
  delete o.bonus; o.skl=skl;
  o.pas={}; o.sk.forEach(id=>{ const k=SK[id]; if(k&&k.k==='passive') o.pas[k.p]=lv(k.v, skl[id]||1); });
  return o;
}
function newBattle(teamA, teamB, opts){
  const mk=m=>{ const x=makeMon(m.sp,m.lvl,{uid:m.uid,bonus:m.bonus,skl:m.skl,items:Array.isArray(m.items)?m.items.slice(0,5):undefined}); if(m.hpMul){ x.maxhp=x.hp=Math.round(x.hp*m.hpMul); x.atk=Math.max(1,Math.round(x.atk*m.hpMul)); } return x; };
  const b = {sides:[{name:teamA.name, mons:teamA.mons.map(mk)},{name:teamB.name, mons:teamB.mons.map(mk)}],
    order:[], turnIdx:0, round:0, rng:(opts&&opts.seed)|| (Math.random()*2**31|0), log:[], ev:[], over:false, winner:null, seq:0, mode:(opts&&opts.mode)||'campaign', single:!!(opts&&opts.single)};
  if(b.single){ b.sides.forEach(sd=>sd.active=null); const f=rnd(b)<.5?0:1; b.phase='pick'; b.pickQ=[f,1-f]; b.pickSide=f; b.first=f; return b; }
  startRound(b); beginTurn(b);
  return b;
}
function alive(b,s){ return b.sides[s].mons.filter(m=>m.hp>0); }
function startRound(b){
  b.round++;
  const arr=[];
  if(b.first==null) b.first=rnd(b)<.5?0:1;
  const f=b.first;
  if(b.single){ [f,1-f].forEach(s=>{ const sd=b.sides[s], m=sd.mons[sd.active]; if(m&&m.hp>0) arr.push([s,sd.active]); }); }
  else { const L=[f,1-f].map(s=>b.sides[s].mons.map((m,i)=>m.hp>0?[s,i]:null).filter(Boolean)); for(let k=0;k<Math.max(L[0].length,L[1].length);k++){ if(L[0][k]) arr.push(L[0][k]); if(L[1][k]) arr.push(L[1][k]); } }
  b.order = arr; b.turnIdx=0;
}
function actor(b){ if(b.single&&b.phase!=='fight') return null; const o=b.order[b.turnIdx]; if(!o) return null; const i=b.single?b.sides[o[0]].active:o[1]; return {s:o[0],i,m:b.sides[o[0]].mons[i]}; }
function log(b,t){ b.log.push(t); if(b.log.length>40) b.log.shift(); }
function checkOver(b){
  if(b.over) return true;
  const a0=alive(b,0).length, a1=alive(b,1).length;
  if(!a0||!a1){ b.over=true; b.winner = a0?0:1; log(b, `${b.sides[b.winner].name} wins!`); return true; }
  return false;
}
function beginTurn(b){
  let guard=0;
  // each turn that starts here (a stunned turn that passes, then the next actor's start-of-turn ticks) plays after the action that came before it
  const tagEv=()=>{ if(!b.ev) return; for(let j=b._tgFrom|0;j<b.ev.length;j++) if(b.ev[j].tg==null) b.ev[j].tg=b._tgN|0; b._tgFrom=b.ev.length; };
  b._tgFrom=b.ev?b.ev.length:0;
  try{
  while(!b.over && guard++<300){
    if(b.turnIdx>=b.order.length) startRound(b);
    const a = actor(b); const m=a.m;
    if(m.hp<=0){ b.turnIdx++; continue; }
    tagEv(); b._tgN=(b._tgN|0)+1;
    b.turnSide=a.s; // whose turn this is; a KO never changes the alternation
    const koIn=!!(b._koIn&&b._koIn.includes(a.s+':'+a.i)); b._koIn=null; // a monster sent in after a KO doesn't take DoT damage on the turn it comes in
    const st=m.st;
    ['bubble','lsh','fsh','fwall','nsh','ash','mshield','absorb','crit','focus','evade','flret','cripple','blind','bers','pers','soak','scorch','eshift','crush','wcry','wdef'].forEach(k=>{ if(st[k]>0){ if(st[k+'F']){ st[k+'F']=0; return; } st[k]--; if(!st[k]&&st[k+'Hp']!=null) st[k+'Hp']=0; } }); tickStacks(st);
    const stunned=st.stun>0; if(stunned){ log(b,`${m.n} is stunned and can't move!`); b.ev.push({k:'stun',s:a.s,i:a.i,ph:1}); }
    for(const [k,el,nm] of [['burn','fire','its burn'],['poison','nature','poison'],['fumes','nature','the toxic fumes'],['pest','nature','the plague'],['storm','bolt','the storm'],['frost','water','the blizzard'],['soul','nature','soul drain']]){
      if(st[k]>0 && m.hp>0 && !koIn){ const d=Math.min(m.hp,Math.max(1,Math.round(st[k+'D']*(b.sdMul||1)))); m.hp=Math.max(0,m.hp-d); st[k]--; b.ev.push({k:'dot',s:a.s,i:a.i,v:d,el,dk:k,ph:1}); log(b,`${m.n} is hurt by ${nm}.`);
        if(st[k+'H']&&st[k+'By']){ const c=b.sides[st[k+'By'][0]]&&b.sides[st[k+'By'][0]].mons[st[k+'By'][1]]; if(c&&c.hp>0){ const h=Math.min(c.maxhp-c.hp,st[k+'H']); c.hp+=h; b.ev.push({k:'heal',s:st[k+'By'][0],i:st[k+'By'][1],v:st[k+'H'],rv:h,ph:1}); } } }
    }
    // Soul Drain's heal is the caster's own buff: it ticks on the caster's turns (frozen while benched) and Purge keeps it

    if(m.hp<=0){ log(b,`${m.n} fainted.`); if(checkOver(b)) return; if(b.single){ b._koOwn=a.s; needPicks(b);  /* fell to a DoT before acting: the turn is still theirs */ return; } b.turnIdx++; continue; }
    if(stunned){ st.stun--; if(m.hp>0) endRegen(b,a,m,{s:999,r:999}); b.turnIdx++; continue; }
    b.swapped=false;
    return;
  }
  } finally { tagEv(); }
}
function endRegen(b,a,me,hot0){
    if(me.pas.roots!=null){ const v=me.pas.roots>=1?Math.round(me.pas.roots):Math.round(me.maxhp*me.pas.roots); const h=Math.min(me.maxhp-me.hp, v); me.hp+=h; b.ev.push({k:'heal',s:a.s,i:a.i,v:v,rv:h,end:1,ph:2}); }
    // heal-over-time (Soul Drain, Regrowth, Devour) lands at the end of the monster's own turn
    const newS=(me.st.soulh|0)>hot0.s, newR=(me.st.roots|0)>hot0.r;
    if(me.st.soulh>0 && !newS && me.hp>0){ const h=Math.min(me.maxhp-me.hp,me.st.soulhV|0); me.hp+=h; me.st.soulh--; b.ev.push({k:'heal',s:a.s,i:a.i,v:me.st.soulhV|0,rv:h,end:1,ph:2}); }
    if(me.st.roots>0 && !newR && me.hp>0){ const h=Math.min(me.maxhp-me.hp,Math.max(1,Math.round(me.maxhp*me.st.rootsV))); me.hp+=h; me.st.roots--; b.ev.push({k:'heal',s:a.s,i:a.i,v:h,rv:h,end:1,ph:2}); }
    if(me.pas.camel){ const g=Math.min(me.maxmp-me.mp, Math.round(me.pas.camel)); me.mp+=g; b.ev.push({k:'mana',s:a.s,i:a.i,v:g,rv:g,end:1,ph:2}); }
    if(me.fx.rhp&&me.hp>0){ const h=Math.min(me.maxhp-me.hp, me.fx.rhp); me.hp+=h; b.ev.push({k:'heal',s:a.s,i:a.i,v:me.fx.rhp,rv:h,end:1,ph:3}); }
    if(me.fx.rmp&&me.hp>0){ const g=Math.min(me.maxmp-me.mp, me.fx.rmp); me.mp+=g; b.ev.push({k:'mana',s:a.s,i:a.i,v:me.fx.rmp,rv:g,end:1,ph:3}); }
  
}
function needPicks(b){ const q=[]; b.sides.forEach((sd,s)=>{ const m=sd.mons[sd.active]; if(!m||m.hp<=0) q.push(s); }); if(q.length){ b.phase='pick'; b.pickQ=q; b.pickSide=q[0]; b.koPick=q.slice(); return true; } return false; }
function benchOf(b,s){ const sd=b.sides[s]; return sd.mons.map((m,i)=>i).filter(i=>i!==sd.active&&sd.mons[i].hp>0); }
function pick(b,s,idx){
  if(b.over||b.phase!=='pick'||b.pickSide!==s) return false;
  const sd=b.sides[s]; if(!sd.mons[idx]||sd.mons[idx].hp<=0||idx===sd.active) idx=benchOf(b,s)[0];
  if(idx==null) return false;
  sd.active=idx; sd.mons[idx].seen=1; if(b.koPick&&b.koPick.includes(s)) (b._koIn=b._koIn||[]).push(s+':'+idx); b.ev=[{k:'enter',s,i:idx}]; log(b,`${sd.name} sent out ${sd.mons[idx].n}!`);
  if(!b.round&&b.firstOut==null){ b.firstOut=s; b.first=s; } // first monster out moves first
  b.pickQ.shift(); b.seq++;
  if(b.pickQ.length){ b.pickSide=b.pickQ[0]; return true; }
  if(b.round>0&&b.koPick&&b.turnSide!=null) b.first=b._koOwn!=null?b._koOwn:1-b.turnSide; b.koPick=null; b._koOwn=null;
  b.phase='fight'; b.pickSide=null; startRound(b); beginTurn(b); return true;
}
function aiPick(b,s){ const foe=b.sides[1-s].mons[b.sides[1-s].active]; let best=null,bs=-1; benchOf(b,s).forEach(i=>{ const m=b.sides[s].mons[i]; let sc=m.hp/m.maxhp+ (foe?elemMult(m.el,foe.el)-elemMult(foe.el,m.el):0)+Math.random()*.3; if(sc>bs){bs=sc;best=i;} }); return best; }
function castable(m){ return ['basic'].concat(m.sk.filter(id=>SK[id].k!=='passive')); }
function usable(m){ return castable(m).filter(id=>m.mp>=skCost(id,m.skl[id]||1)); }
function validTargets(b, s, skId){
  const t = SK[skId].t;
  if(b.single){ const f=b.sides[1-s]; if(t==='enemy') return f.mons[f.active]&&f.mons[f.active].hp>0?[f.active]:[]; if(t==='ally') return [b.sides[s].active]; return []; }
  if(t==='enemy') return b.sides[1-s].mons.map((m,i)=>m.hp>0?i:-1).filter(i=>i>=0);
  if(t==='ally') return b.sides[s].mons.map((m,i)=>m.hp>0?i:-1).filter(i=>i>=0);
  return [];
}
const SHIELD_VS = {bubble:['neutral','fire','bolt'], lsh:['neutral','water','fire'], fsh:['fire','neutral'], nsh:null, ash:null};
// Krill's Sword: the extra damage its wearer takes still lands when an attack misses them (Hardened still cuts it)
function missTake(b,ds,di){ const d=b.sides[ds].mons[di]; let t=(d.fx&&d.fx.tflat)|0; if(t<=0||d.hp<=0) return 0; if(d.pas.hardF>0) t-=Math.min(t,Math.round(d.pas.hardF)); if(t<=0) return 0;
  const v=Math.min(d.hp,t); d.hp-=v; b.ev.push({k:'hit',s:ds,i:di,v,el:'neutral',crit:false,eff:'',blocked:0,missed:1}); return v; }
function dealHit(b, as, ds, di, mult, el, dmgMods, pierce){
  const a=as.m; const d = b.sides[ds].mons[di]; if(d.hp<=0) return 0;
  if(d.st.evade>0 && rnd(b)<d.st.evadeV){ b.ev.push({k:'miss',s:ds,i:di}); log(b,`${a.n} missed!`); return missTake(b,ds,di); }
  if(b._blindMiss){ b.ev.push({k:'miss',s:ds,i:di}); log(b,`${a.n} is blinded and missed!`); return missTake(b,ds,di); }
  let dmg = mult*elemMult(el, d.el);
  // MK order: the attacker's % boosts (Fire Focus, Berserk…) on the ability's damage → + Fury Fist (physical) → physical defense
  // (Thick Skin, knocked down by each Crush Punch; below zero it adds damage) → + item flats (Krill's Sword dealt/taken, elemental items)
  // → what the target takes extra (Berserk's downside…) → Hardened's flat cut.   Checks: Elric 415, Soul Eater 252, Feed 322.
  dmg = Math.floor(dmg*dmgMods+1e-9);
  if(a.pas.fury && (!el||el==='neutral')) dmg+=a.pas.fury;
  if(!el||el==='neutral'){ const R=(d.pas.thick||0)-(d.st.crush>0?(d.st.crushV||0):0); if(R) dmg=Math.floor(dmg*(1-R)+1e-9); }
  dmg += (a.fx&&a.fx.dflat||0) + (d.fx&&d.fx.tflat||0);
  if(a.fx){ if(el==='nature') dmg+=a.fx.dnat|0; else if(el==='water') dmg+=a.fx.dwat|0; else if(el==='fire') dmg+=a.fx.dfir|0; else if(el==='bolt') dmg+=a.fx.dblt|0; }
  if(a.fx&&a.fx.pblt&&el==='bolt') dmg=Math.floor(dmg*(1+a.fx.pblt/100)+1e-9);
  if(a.st.cripple>0) dmg*=1-a.st.crippleV;
  if(el==='water' && d.st.soak>0) dmg*=1+(d.st.soakV||0);
  if(el==='fire' && d.st.scorch>0) dmg*=1+(d.st.scorchV||0);
  if((!el||el==='neutral') && d.st.taunt>0) dmg*=1+(d.st.tauntV||0);
  if((!el||el==='neutral') && a.st && a.st.taunt>0) dmg*=1+(a.st.tauntV||0);
  if((!el||el==='neutral') && a.st && a.st.wcry>0) dmg*=1-(a.st.wcryV||0);
  if((!el||el==='neutral') && d.st.wdef>0) dmg*=1-(d.st.wdefV||0);
  if(el==='bolt' && d.st.zap>0) dmg*=1+(d.st.zapV||0);
  if(el==='nature' && d.st.acid>0) dmg*=1+(d.st.acidV||0);
  if(a.st.eshift>0 && (el==='bolt'||el==='neutral')) dmg*=1-(a.st.eshiftV||0);
  if(d.st.eshift>0 && (el==='fire'||el==='water')) dmg*=1+(d.st.eshiftR||0);
  if(d.st.bers>0) dmg*=1+(d.st.bersR||0);
  if(d.st.calmf>0){ if(el==='water'||el==='nature') dmg*=1-(d.st.calmfV||0); else if(el==='fire'||el==='bolt') dmg*=1+(d.st.calmfrV||0); }
  if(d.st.wrathf>0){ if(el==='fire'||el==='bolt') dmg*=1-(d.st.wrathfV||0); else if(el==='water'||el==='nature') dmg*=1+(d.st.wrathfrV||0); }
  const crit = !b._noCrit && ((a.st.crit>0 && rnd(b)<a.st.critV) || (a.pas.dbl>0 && rnd(b)<a.pas.dbl)); if(crit) dmg*=2;
  if(a.pas.pounce) dmg*=1+a.pas.pounce;
  if((el==='bolt'||el==='nature') && d.pas.grounded) dmg*=1-d.pas.grounded;
  if((el==='fire'||el==='water') && d.pas.sweaty) dmg*=1-d.pas.sweaty;
  if(d.st.pers>0) dmg*=1-d.st.persV;
  if(el==='neutral' && d.pas.hard) dmg*=1-d.pas.hard;
  if(b.sdMul>1) dmg*=b.sdMul; // Sudden Death
  dmg = Math.max(1, Math.floor(dmg+1e-9));
  let blocked=0;
  if(d.pas.hardF>0){ const x=Math.min(dmg,Math.round(d.pas.hardF)); dmg-=x; blocked+=x; } // Hardened: flat cut to every incoming hit
  { const f=d.fx||{}; const bl=(!el||el==='neutral')?(f.bphys|0):(f.belem|0); if(bl>0){ const x=Math.min(dmg,bl); dmg-=x; blocked+=x; } }
  for(const sh of (pierce?[]:['bubble','fsh','lsh','nsh','ash'])){
    if(dmg<=0) break;
    // shields reduce every direct hit by a flat amount while they're up (they don't wear down)
    if(d.st[sh]>0 && d.st[sh+'Hp']>0 && (!SHIELD_VS[sh] || SHIELD_VS[sh].includes(el))){ const ab=Math.min(dmg, d.st[sh+'Hp']); dmg-=ab; blocked+=ab; }
  }
  // Absorb and Mana Shield resolve in the order they were cast:
  //  absorb first -> gain mana, then the shield pays for the blocked damage out of mana; shield first -> mana pays, life drops, then absorb refills
  const absOn=d.st.absorb>0, mshOn=d.st.mshield>0, absFirst=absOn&&(!mshOn||(d.st.absorbAt||0)<(d.st.mshieldAt||0));
  const doAbsorb=()=>{ const left=Math.max(0,Math.min(dmg,d.hp)); if(absOn && left>0 && d.hp-left>0){ const g=Math.min(d.maxmp-d.mp, Math.round(left*d.st.absorbV)); if(g>0){ d.mp+=g; b.ev.push({k:'mana',s:ds,i:di,v:g,absorb:1}); } } };
  const doShield=()=>{ if(mshOn && d.mp>0 && dmg>0){ const ab=Math.min(Math.round(dmg*d.st.mshieldV), d.mp*2); if(ab>0){ const c=Math.ceil(ab/2); d.mp-=c; dmg-=ab; blocked+=ab; b.ev.push({k:'mana',s:ds,i:di,v:-c,msh:1}); } } };
  let absLater=false;
  if(absFirst){ doAbsorb(); doShield(); } else { doShield(); absLater=true; }
  dmg=Math.max(0,Math.min(dmg,d.hp));  // never more than the life they had left
  d.hp = Math.max(0, d.hp-dmg);
  b.ev.push({k:'hit',s:ds,i:di,v:dmg,crit,eff:elemMult(el,d.el)>1?'up':elemMult(el,d.el)<1?'down':'',el,blocked});
  if(absLater&&d.hp>0){ const left=dmg; if(absOn && left>0){ const g=Math.min(d.maxmp-d.mp, Math.round(left*d.st.absorbV)); if(g>0){ d.mp+=g; b.ev.push({k:'mana',s:ds,i:di,v:g,absorb:1,after:1}); } } }
  // Flash: zaps the attacker for a fixed amount whenever a hit lands
  if(d.st.flret>0 && a.hp>0 && a!==d && (dmg+blocked)>0){ const r=Math.min(a.hp,Math.round(d.st.flretV||0)); if(r>0){ a.hp=Math.max(0,a.hp-r); b.ev.push({k:'hit',s:as.s,i:as.i,v:r,el:'bolt'}); } }
  // Fire Wall: every direct hit on you burns the attacker for a fixed amount (blocks nothing)
  if(d.st.fwall>0 && a.hp>0 && a!==d){ const r=Math.min(a.hp,Math.round(d.st.fwallV||0)); if(r>0){ a.hp=Math.max(0,a.hp-r); b.ev.push({k:'hit',s:as.s,i:as.i,v:r,el:'fire'}); log(b,`The fire wall burns ${a.n}!`); } }
  if(d.st.fsh>0 && a.hp>0 && rnd(b)<0.3 && !a.st.burn){ a.st.burn=2; a.st.burnD=6+d.lvl; log(b,`${a.n} got singed!`); }
  if(d.hp<=0) log(b,`${d.n} fainted.`);
  return dmg;
}
function act(b, action){
  if(b.over) return false;
  const a = actor(b); if(!a) return false;
  const hot0={s:a.m.st.soulh|0,r:a.m.st.roots|0};
  if(b.single && action && action.swap!=null){
    const i=action.swap; const sd=b.sides[a.s];
    if(!sd.mons[i] || sd.mons[i].hp<=0 || i===sd.active) return false;
    sd.active=i; sd.mons[i].seen=1; b.swapped=true; b.order[b.turnIdx]=[a.s,i]; b.ev=[{k:'enter',s:a.s,i}]; log(b,`${sd.name} swapped in ${sd.mons[i].n}!`); b.seq++; return true;
  }
  let skId = action && action.skill;
  if(!skId || !SK[skId] || SK[skId].k==='passive' || !(skId==='basic'||a.m.sk.includes(skId))) skId='basic';
  let L=a.m.skl[skId]||1; let cost=skCost(skId,L);
  if(a.m.mp<cost){ skId='basic'; L=1; cost=0; }
  const sk = SK[skId];
  let tgt = action ? action.target : null;
  const vt = validTargets(b,a.s,skId);
  if(vt.length && !vt.includes(tgt)) tgt = vt[0];
  b.ev = [];
  a.m.mp -= cost;
  b.ev.push({k:'act',s:a.s,i:a.i,sk:skId});
  log(b, `${a.m.n} used ${sk.n}.`);
  const foe = 1-a.s, me=a.m;
  if(sk.k==='hit'){
    let mod=1; if(me.st.focus>0) mod*=1+me.st.focusV; if(me.st.bers>0) mod*=1+(me.st.bersV||0); if(me.st.charge>0){ mod*=1+me.st.chargeV; me.st.charge=0; }
    const targets = sk.t==='allE' ? (b.single?[b.sides[foe].active]:b.sides[foe].mons.map((m,i)=>i)).filter(i=>b.sides[foe].mons[i].hp>0) : [tgt];
    let tot=0; const ev0=b.ev.length;
    b._blindMiss = me.st.blind>0 && rnd(b)<me.st.blindV; me.st.blind=0; // Blinding Spray: one roll for the next attack, then it's used up
    targets.forEach(ti=>{
      const d0=b.sides[foe].mons[ti]; let tm=mod;
      if(sk.fullBonus && d0.hp>=d0.maxhp) tm*=1+sk.fullBonus;
      if(sk.burnBonus && d0.st.burn>0) tm*=1+sk.burnBonus;
      if(sk.missingBonus) tm*=1+sk.missingBonus*(1-me.hp/me.maxhp);
      if(sk.dbl && rnd(b)<sk.dbl) tm*=2;
      b._sk=skId;
      b._noCrit=!!sk.noCrit;
      if(sk.trueDmg){ // fixed damage: ignores shields, resistances, buffs, items and crits (a dodge still dodges)
        if((d0.st.evade>0 && rnd(b)<d0.st.evadeV)||b._blindMiss){ b.ev.push({k:'miss',s:foe,i:ti}); tot+=missTake(b,foe,ti); }
        else { const v=Math.min(d0.hp,Math.round(skDmg(skId,L,me)*(b.sdMul||1))); d0.hp-=v; tot+=v; b.ev.push({k:'hit',s:foe,i:ti,v,el:sk.el,crit:false,eff:'',blocked:0}); }
      } else if(sk.miss && rnd(b)<sk.miss){ b.ev.push({k:'miss',s:foe,i:ti}); log(b,`${a.n} missed!`); tot+=missTake(b,foe,ti); } // abilities with their own chance to miss (Zap)
      else
      for(let h=0;h<(sk.hits||1);h++) tot+=dealHit(b,a,foe,ti,sk.pctCur?Math.max(1,Math.round(d0.hp*lv(sk.pctCur,L))):skDmg(skId,L,me),sk.dmgEl||sk.el,tm,sk.pierce);
      b._noCrit=false;
      if(sk.stormTick && d0.hp>0){ d0.st.storm=sk.stormTurns; d0.st.stormD=lv(sk.stormTick,L); b.ev.push({k:'buff',s:foe,i:ti,b:'storm'}); }
      if(d0.hp>0 && sk.drainFrac){ const x=Math.min(d0.mp, Math.round(tot*sk.drainFrac)); d0.mp-=x; }
      if(d0.hp>0 && sk.acid){ addStack(d0.st,'acid',lv(sk.acid,L),sk.acidTurns||4,skId); b.ev.push({k:'buff',s:foe,i:ti,b:'acid'}); }
      if(d0.hp>0 && sk.zap){ addStack(d0.st,'zap',sk.zap,sk.zapTurns||6,skId); b.ev.push({k:'buff',s:foe,i:ti,b:'zap'}); }
      if(d0.hp>0 && sk.soak){ addStack(d0.st,'soak',Array.isArray(sk.soak)?lv(sk.soak,L):sk.soak,sk.soakTurns||6,skId); b.ev.push({k:'buff',s:foe,i:ti,b:'soak'}); }
      if(sk.rstack&&ti===targets[0]){ const k=sk.rstack, S=me.st[k+'S']=(me.st[k+'S']||[]); S.push({v:lv(sk.v,L),r:lv(sk.v2,L),t:999,at:stSeq()}); me.st[k]=1; me.st[k+'V']=S.reduce((x,y)=>x+y.v,0); me.st[k+'rV']=S.reduce((x,y)=>x+y.r,0); b.ev.push({k:'buff',s:a.s,i:a.i,b:k}); }
      if(d0.hp>0 && sk.taunt){ addStack(d0.st,'taunt',Array.isArray(sk.taunt)?lv(sk.taunt,L):sk.taunt,sk.tauntTurns||4,'taunt'); b.ev.push({k:'buff',s:foe,i:ti,b:'taunt'}); }
      if(d0.hp>0 && sk.crush){ const was=d0.st.crush>0?(d0.st.crushV||0):0; d0.st.crush=sk.crushTurns||4; d0.st.crushF=1; d0.st.crushV=was+(Array.isArray(sk.crush)?lv(sk.crush,L):sk.crush); /* Crush Punches stack */ b.ev.push({k:'buff',s:foe,i:ti,b:'crush'}); }
      if(d0.hp>0 && sk.scorch){ addStack(d0.st,'scorch',Array.isArray(sk.scorch)?lv(sk.scorch,L):sk.scorch,sk.scorchTurns||6,skId); b.ev.push({k:'buff',s:foe,i:ti,b:'scorch'}); }
      if(d0.hp>0 && sk.blind){ d0.st.blind=1; d0.st.blindF=1; d0.st.blindV=lv(sk.blind,L); b.ev.push({k:'buff',s:foe,i:ti,b:'blind'}); log(b,`${d0.n} is blinded!`); }
      if(d0.hp>0 && sk.weaken){ d0.st.cripple=sk.weakenTurns||2; d0.st.crippleF=1; d0.st.crippleV=Math.max(d0.st.crippleV||0, lv(sk.weaken,L)); b.ev.push({k:'buff',s:foe,i:ti,b:'cripple'}); }
      const d=b.sides[foe].mons[ti]; if(d.hp<=0) return;
      if(sk.burn && rnd(b)<lv(sk.burn,L) && !(d.pas.sweaty && rnd(b)<0.5)){ d.st.burn=3; d.st.burnD=sk.btick?lv(sk.btick,L):8; log(b,`${d.n} was burned!`); }
      if(sk.stun && rnd(b)<lv(sk.stun,L)){ d.st.stun=1; log(b,`${d.n} is stunned!`); }
      if(sk.burnmp){ const x=Math.min(d.mp, Math.round(lv(sk.burnmp,L))); d.mp-=x;
        // show the mana burn before the damage: slot it ahead of this target's hit
        if(x>0){ let hi=-1; for(let q=b.ev.length-1;q>=0;q--){ const e=b.ev[q]; if(e.k==='act') break; if(e.k==='hit'&&e.s===foe&&e.i===ti){ hi=q; break; } } const me2={k:'mana',s:foe,i:ti,v:-x,rv:-x,msh:1,burn:1}; if(hi>=0) b.ev.splice(hi,0,me2); else b.ev.push(me2); } }
    });
    b._blindMiss=false;
    const landed=!b.ev.slice(ev0).some(e=>e.k==='miss'&&e.s===foe); // a hit for 0 still lands; a dodge doesn't
    if(sk.mpAtk && landed && me.hp>0){ const d1=b.sides[foe].mons[targets[0]]; const x=Math.min(d1?d1.mp:0, Math.round(me.atk*lv(sk.mpAtk,L))); if(x>0){ d1.mp-=x; const g=Math.min(me.maxmp-me.mp,x); me.mp+=g; if(x>0){ b.ev.push({k:'mana',s:foe,i:tgt,v:-x,rv:-x,ph:2,pre:500}); b.ev.push({k:'mana',s:a.s,i:a.i,v:x,rv:g,ph:2,pre:550}); /* drain shows after the damage fades, the gain after the drain fades */ } } }
    if(sk.hotFlat && me.hp>0){ me.st.roots=sk.turns||2; me.st.rootsV=lv(sk.hotFlat,L)/me.maxhp; b.ev.push({k:'buff',s:a.s,i:a.i,b:'roots'}); if(sk.hotNow) hot0.r=99; }
    if(sk.leech && tot>0 && me.hp>0){ const hv=Math.min(me.maxhp-me.hp,Math.round(tot*(sk.leechL?lv(sk.leechL,L):sk.leech))); me.hp+=hv; b.ev.push({k:'heal',s:a.s,i:a.i,v:hv,ph:2,pre:500}); /* shows once the damage number fades */ }
    if(sk.mpgain && tot>0){ me.mp=Math.min(me.maxmp, me.mp+Math.round(tot*sk.mpgain)); }
    if(sk.mpLeech && landed && me.hp>0){ /* siphons its listed amount whatever damage got through (a dodge still misses) */ const d1=b.sides[foe].mons[tgt]; const x=Math.min(d1.mp, Math.round(sk.mpSteal?lv(sk.mpSteal,L):lv(sk.dmg,L)*sk.mpLeech)); d1.mp-=x; const g=Math.min(me.maxmp-me.mp,x); me.mp+=g; if(x>0){ b.ev.push({k:'mana',s:foe,i:tgt,v:-x,rv:-x,ph:2,pre:500}); b.ev.push({k:'mana',s:a.s,i:a.i,v:x,rv:g,ph:2,pre:550}); /* drain shows after the damage fades, the gain after the drain fades */ } }
    if(sk.recoil && me.hp>0){ /* fixed self-damage: listed damage x recoil, whatever boosts, items or debuffs did to the hit */ const r=Math.min(me.hp,Math.max(1,Math.round(lv(sk.dmg,L)*sk.recoil))); me.hp=Math.max(0,me.hp-r); b.ev.push({k:'hit',s:a.s,i:a.i,v:r,el:'fire',recoil:1}); log(b,`${me.n} is hurt by the recoil!`); if(me.hp<=0) log(b,`${me.n} fainted.`); }
    if(sk.hitHeal && me.hp>0){ const hv=Math.min(me.maxhp-me.hp,Math.round(lv(sk.hitHeal,L))); me.hp+=hv; b.ev.push({k:'heal',s:a.s,i:a.i,v:Math.round(lv(sk.hitHeal,L)),rv:hv}); }
    if(sk.selfCleanse){ me.st.burn=0; me.st.poison=0; }
    if(sk.selfStun && me.hp>0){ me.st.stun=1; log(b,`${me.n} is stunned by the effort!`); b.ev.push({k:'buff',s:a.s,i:a.i,b:'stun'}); }
    if(sk.selfShield && me.hp>0){ me.st.fwall=3; me.st.fwallV=Math.round(lv(sk.selfShield,L)); b.ev.push({k:'buff',s:a.s,i:a.i,b:'fwall'}); }
    if(sk.selfevade){ me.st.evade=2; me.st.evadeV=lv(sk.selfevade,L); b.ev.push({k:'buff',s:a.s,i:a.i,b:'evade'}); }
  } else if(sk.k==='dot'){
    const d=b.sides[foe].mons[tgt];
    // DoTs can't be dodged
    if(false){}
    else { d.st[sk.dot]=sk.turns; d.st[sk.dot+'D']=lv(sk.tick,L); /* damage over time is never boosted or reduced */ if(sk.weaken){ d.st.cripple=sk.weakenTurns||sk.turns; d.st.crippleF=1; d.st.crippleV=lv(sk.weaken,L); b.ev.push({k:'buff',s:foe,i:tgt,b:'cripple'}); } if(sk.heal){ d.st[sk.dot+'H']=0; me.st.soulh=sk.turns; me.st.soulhV=Math.round(lv(sk.heal,L)); hot0.s=99; b.ev.push({k:'buff',s:a.s,i:a.i,b:'soulh'}); } b.ev.push({k:'buff',s:foe,i:tgt,b:sk.dot==='burn'?'burnt':sk.dot}); log(b,`${d.n} is ${sk.dot==='burn'?'burning':sk.dot==='poison'?'poisoned':'under a storm cloud'}!`); }
  } else if(sk.k==='shield'){
    me.st[sk.sh]=sk.turns; me.st[sk.sh+'Hp']=Math.round(lv(sk.amt,L)); b.ev.push({k:'buff',s:a.s,i:a.i,b:sk.sh});
    if(sk.healF){ const hv=Math.min(me.maxhp-me.hp,Math.round(lv(sk.healF,L))); if(hv>0){ me.hp+=hv; b.ev.push({k:'heal',s:a.s,i:a.i,v:hv,ph:2,pre:500}); } } // shields that also heal (Invulnerability)
  } else if(sk.k==='buff'){
    me.st[sk.buff]=sk.turns; me.st[sk.buff+'V']=lv(sk.v,L); if(sk.v2) me.st[sk.buff+'R']=lv(sk.v2,L); b.ev.push({k:'buff',s:a.s,i:a.i,b:sk.buff});
    if(sk.ret){ me.st.flret=sk.turns; me.st.flretV=Math.round(lv(sk.ret,L)); b.ev.push({k:'buff',s:a.s,i:a.i,b:'flret'}); }
    if(sk.wcry){ const d=b.sides[foe].mons[tgt!=null&&b.sides[foe].mons[tgt]&&b.sides[foe].mons[tgt].hp>0?tgt:(b.sides[foe].active!=null?b.sides[foe].active:b.sides[foe].mons.findIndex(x=>x.hp>0))]; if(d&&d.hp>0){ d.st.wcry=sk.turns; d.st.wcryF=1; d.st.wcryV=lv(sk.wcry,L); b.ev.push({k:'buff',s:foe,i:tgt,b:'wcry'}); } }
  } else if(sk.k==='debuff'){
    const d=b.sides[foe].mons[tgt]; d.st[sk.buff]=sk.turns; d.st[sk.buff+'F']=1; d.st[sk.buff+'V']=Math.min(.75,lv(sk.v,L)); if(sk.v2) d.st[sk.buff+'R']=lv(sk.v2,L); b.ev.push({k:'buff',s:foe,i:tgt,b:sk.buff}); log(b,sk.buff==='cripple'?`${d.n} is crippled!`:`${d.n} is weakened!`);
  } else if(sk.k==='heal'){
    if(sk.hot){ me.st.roots=sk.turns; me.st.rootsV=sk.hotIsFlat?lv(sk.hot,L)/me.maxhp:lv(sk.hot,L); b.ev.push({k:'buff',s:a.s,i:a.i,b:'roots'}); if(sk.hotNow) hot0.r=99; }
    if(sk.heal){ const hv=Math.min(me.maxhp-me.hp,Math.round(me.maxhp*lv(sk.heal,L))); me.hp+=hv; b.ev.push({k:'heal',s:a.s,i:a.i,v:hv,ph:2,pre:500}); /* shows once the damage number fades */ }
    if(sk.mpHeal){ const v=Math.round(lv(sk.mpHeal,L)), g=Math.min(me.maxmp-me.mp,v); me.mp+=g; b.ev.push({k:'mana',s:a.s,i:a.i,v,rv:g}); }
    if(sk.healFlat){ const hv=Math.min(me.maxhp-me.hp,Math.round(lv(sk.healFlat,L))); me.hp+=hv; b.ev.push({k:'heal',s:a.s,i:a.i,v:hv,ph:2,pre:500}); /* shows once the damage number fades */ }
    if(sk.cleanse){ ['burn','poison','fumes','pest','storm','frost','cripple','blind','stun','soak','scorch','zap','acid','eshift','crush','taunt','soul','wcry'].forEach(k=>me.st[k]=0); me.st.soakS=[]; me.st.scorchS=[]; me.st.acidS=[]; me.st.tauntS=[]; me.st.zapS=[]; }
  } else if(sk.k==='drain' && sk.stealHp){
    const d=b.sides[foe].mons[tgt];
    if((d.st.evade>0 && rnd(b)<d.st.evadeV)||((x=>(me.st.blind=0,x))(me.st.blind>0 && rnd(b)<me.st.blindV))){ b.ev.push({k:'miss',s:foe,i:tgt}); log(b,`${a.n} missed!`); }
    else { const x=Math.min(d.hp, Math.max(1,Math.round(lv(sk.stealHp,L)))); d.hp-=x; b.ev.push({k:'hit',s:foe,i:tgt,v:x,el:'nature'}); const hv=Math.min(me.maxhp-me.hp,x); me.hp+=hv; b.ev.push({k:'heal',s:a.s,i:a.i,v:hv}); log(b,`${me.n} fed on ${d.n}!`); if(d.hp<=0) log(b,`${d.n} fainted.`); }
  } else if(sk.k==='drain'){
    const d=b.sides[foe].mons[tgt]; const x=Math.min(d.mp, Math.round(lv(sk.steal,L))); d.mp-=x; const g=Math.min(me.maxmp-me.mp,x); me.mp+=g; if(x>0){ b.ev.push({k:'mana',s:foe,i:tgt,v:-x,rv:-x}); b.ev.push({k:'mana',s:a.s,i:a.i,v:x,rv:g,ph:2,pre:1000,hyd:1}); } log(b,`${me.n} stole ${x} mana!`);
  }
  if(me.hp>0 && !b.over){
    endRegen(b,a,me,hot0);
  }
  b.seq++;
  if(checkOver(b)) return true;
  if(b.single && needPicks(b)) return true;
  b.turnIdx++;
  beginTurn(b);
  return true;
}
// roughly how hard a monster hits on its turn: its best affordable attack, items included
function foeHit(d){ let best=(d.atk||0)+((d.fx&&d.fx.dflat)|0); (d.sk||[]).forEach(k=>{ const q=SK[k]; if(!q||q.k!=='hit'||q.t!=='enemy') return; const L=(d.skl&&d.skl[k])||1; if(d.mp<skCost(k,L)) return; let v=0; try{ v=skDmg(k,L,d)*(q.hits||1)+((d.fx&&d.fx.dflat)|0); }catch(_){} if(v>best) best=v; }); return best; }
function aiChoose(b){
  const a = actor(b); const m=a.m; const foe=1-a.s;
  const foes=b.sides[foe].mons.map((d,i)=>[d,i]).filter(([d])=>d.hp>0);
  let best=null, bestScore=-1;
  const hpPct=m.hp/m.maxhp;
  for(const id of usable(m)){
    const sk=SK[id]; const L=m.skl[id]||1; let score=0, target=null;
    if(sk.k==='hit'){
      const mod=(m.st.focus>0?1+m.st.focusV:1)*(m.st.charge>0?1+m.st.chargeV:1);
      if(sk.t==='allE') score=foes.reduce((t,[d])=>t+skDmg(id,L,m),0)*mod*0.9;
      else for(const [d,i] of foes){ let est=skDmg(id,L,m)*(sk.hits||1)*mod; if(sk.fullBonus&&d.hp>=d.maxhp) est*=1+sk.fullBonus; if(sk.burnBonus&&d.st.burn>0) est*=1+sk.burnBonus; if(sk.missingBonus) est*=1+sk.missingBonus*(1-hpPct); const sc=est*(est>=d.hp?2:1)+(sk.stun?6:0)+(sk.burn?5:0)+(sk.leech&&hpPct<.6?est*.4:0); if(sc>score){score=sc;target=i;} }
      if(sk.recoil && m.hp/m.maxhp<0.35) score*=0.3;
      if(sk.hitHeal) score+=Math.min(m.maxhp-m.hp, lv(sk.hitHeal,L));
      { const tank=(m.sk||[]).some(k=>SK[k]&&SK[k].mpHeal&&SK[k].hot); const tgt0=target!=null?b.sides[foe].mons[target]:null;
        if(tank&&skCost(id,L)>0&&!(tgt0&&skDmg(id,L,m)*(sk.hits||1)*mod>=tgt0.hp)) score*=(sk.hitHeal&&hpPct<0.5)?0.7:0.2; } // a staller (Florathor) lets its fumes and heals do the work: costly hits only to finish
      if(sk.rstack){ const k=sk.rstack, foeEl=foes.length?foes[0][0].el:null, good=k==='calmf'?['water','nature']:['fire','bolt']; score+=m.atk*((m.st[k+'S']||[]).length<4?0.5:0.15)*(foeEl&&good.includes(foeEl)?2:1); } // stacking resistance is worth more than a plain attack
      score -= skCost(id,L)*0.15;
    } else if(sk.k==='dot'){
      const hasDeb=(m.sk||[]).some(k=>SK[k]&&SK[k].k==='debuff'&&m.mp>=skCost(k,m.skl[k]||1)+skCost(id,L)); // poison does its damage whenever it lands; cripple only helps while it's up, so cripple first
      for(const [d,i] of foes){ if(d.st[sk.dot]>0) continue; const sc=(hasDeb&&!(d.st.cripple>0)?0.6:1)*(lv(sk.tick,L)*sk.turns*0.75)+(sk.weaken?foeHit(d)*lv(sk.weaken,L)*Math.min(3,sk.weakenTurns||sk.turns)*0.8:0); if(sc>score){score=sc;target=i;} }
    } else if(sk.k==='shield'){ score = m.st[sk.sh]>0?0: m.atk*(hpPct<0.8?1.6:0.9); }
    else if(sk.k==='buff'){ score = m.st[sk.buff]>0?0: m.atk*(sk.buff==='charge'?1.2:sk.buff==='mshield'?(hpPct<0.6?1.5:0.6):1.1); }
    else if(sk.k==='debuff'){ // worth the damage it stops: a big hitter (5-sword Ghost) is the one to cripple, a weak one isn't
      for(const [d,i] of foes){ const kk=sk.buff||'cripple'; if(d.st[kk]>0) continue; const sc=foeHit(d)*Math.min(.75,lv(sk.v,L))*Math.min(3,sk.turns||3)*0.8; if(sc>score){score=sc;target=i;} } }
    else if(sk.k==='heal'){ // worth it only if the life (and cleanse) gained beats what we'd do by attacking instead
      if(sk.hot&&m.st.roots>1){ score=0; } else {
        const miss=m.maxhp-m.hp; let hv=0;
        if(sk.healFlat) hv+=lv(sk.healFlat,L); if(sk.heal&&!sk.k) hv+=lv(sk.heal,L);
        if(sk.hot) hv+=(sk.hotIsFlat?lv(sk.hot,L):lv(sk.hot,L)*m.maxhp)*(sk.turns||1)*0.8;
        if(sk.healPct) hv+=m.maxhp*lv(sk.healPct,L);
        hv=Math.min(miss,hv);
        let mv=sk.mpHeal?Math.min(m.maxmp-m.mp,lv(sk.mpHeal,L))*0.5:0;
        let cv=0;
        if(sk.cleanse){ const d=foes.length?foes[0][0]:null, foeHit=d?d.atk*1.2:0;
          ['burn','poison','fumes','pest','storm','frost','soul'].forEach(k=>{ if(m.st[k]>0) cv+=(m.st[k+'D']||0)*m.st[k]; });
          ['cripple','eshift'].forEach(k=>{ if(m.st[k]>0) cv+=m.atk*(m.st[k+'V']||0)*Math.min(3,m.st[k]); });
          ['taunt','crush','soak','scorch','zap','acid'].forEach(k=>{ if(m.st[k]>0) cv+=foeHit*0.35*Math.min(3,m.st[k]); });
          if(m.st.stun>0) cv+=m.atk;
          // if they can put it right back on for a few mana, wiping it buys almost nothing
          if(d&&cv>0){ const cheap=(d.sk||[]).some(k=>SK[k]&&SK[k].k!=='passive'&&skCost(k,(d.skl&&d.skl[k])||1)<=Math.max(20,d.mp*0.2)&&(SK[k].taunt||SK[k].crush||SK[k].weaken||SK[k].soak||SK[k].scorch||SK[k].zap||SK[k].acid||SK[k].k==='debuff'||SK[k].k==='dot')); if(cheap) cv=0; } }
        // a heal smaller than what they hit us for each turn only delays the loss: hitting back is usually better
        const d0=foes.length?foes[0][0]:null, inc=d0?d0.atk*1.3:0; if(hv>0&&inc>hv*1.5&&hpPct>0.25&&!(sk.hot&&sk.mpHeal)) hv*=0.6;
        if(sk.hot&&sk.mpHeal&&m.st.roots<=1) hv=Math.max(hv,m.atk*1.2); // a staller keeps its bloom going
        score=(hv+mv+cv)*(hpPct<0.35?1.4:1);
      } }
    else if(sk.k==='drain' && sk.stealHp){ const d=foes[0][0]; score=lv(sk.stealHp,L)*(hpPct<.7?1.8:1.1); target=foes[0][1]; }
    else if(sk.k==='drain'){ // mana denial: drain them below the cost of their abilities so they can't use them, and refill our own mana
      for(const [d,i] of foes){ const steal=Math.min(d.mp, Math.round(lv(sk.steal,L))); if(steal<=0) continue;
        const costs=(d.sk||[]).filter(k=>SK[k]&&SK[k].k!=='passive').map(k=>skCost(k,(d.skl&&d.skl[k])||1)).filter(c=>c>0);
        const now=costs.filter(c=>d.mp>=c).length, after=costs.filter(c=>d.mp-steal>=c).length;
        const minC=costs.length?Math.min(...costs):0, need=minC?Math.ceil((d.mp-minC+1)/Math.max(1,Math.round(lv(sk.steal,L)))):99; // drains until they can't cast anything
        const sc=steal*0.5 + (now-after)*m.atk*0.9 + (now>0&&need===2?m.atk*0.9:0) + (now>0&&after===0?m.atk*1.6:0) + (m.mp<m.maxmp*0.35?m.atk*0.8:0);
        if(sc>score){ score=sc; target=i; } } }
    // keep enough mana for our own mana-refill ability (Mana Heal, Pollen Bloom): dropping under it turns us into a plain attacker for the rest of the fight
    { const rest=(m.sk||[]).filter(k=>SK[k]&&SK[k].mpHeal); if(rest.length&&!sk.mpHeal){ // a foe we've seen with a mana drain (Cheep's Mana Shards) can take that much right after: keep it on top
        let drain=0; b.sides[foe].mons.forEach(d=>{ if(d.hp<=0||!d.seen) return; (d.sk||[]).forEach(k=>{ const q=SK[k]; if(q&&q.k==='drain'&&q.steal) drain=Math.max(drain,Math.round(lv(q.steal,(d.skl&&d.skl[k])||1))); }); });
        const reserve=Math.min(...rest.map(k=>skCost(k,m.skl[k]||1)))+drain, cost=skCost(id,L);
        if(cost>0&&m.mp>=reserve&&m.mp-cost<reserve){ const alive=b.sides[foe].mons.filter(d=>d.hp>0); const t=target!=null?b.sides[foe].mons[target]:alive[0];
          const lastKO=sk.k==='hit'&&alive.length===1&&t&&skDmg(id,L,m)*(sk.hits||1)>=t.hp; // the only exception: finishing their last monster
          if(!lastKO) score*=0.05; } }
      if(sk.mpHeal&&m.mp<m.maxmp*0.4) score*=1.5; }
    score *= 0.85+rnd(b)*0.3;
    if(score>bestScore){bestScore=score;best={skill:id,target};}
  }
  return best||{skill:'basic',target:validTargets(b,a.s,'basic')[0]};
}

if(typeof module!=='undefined') module.exports={pick,aiPick,benchOf,EL,FAM,SK,SP,SPI,newBattle,act,aiChoose,actor,statsOf,makeMon,elemMult,skillDesc,power,skCost};
