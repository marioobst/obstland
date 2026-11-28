// Original, deterministic match-3 and village rules. No Gridland source copied.
export const SIZE=6, TYPES=['Apfel','Birne','Holz','Wasser','Laterne'];
export const BUILDINGS=[
 {id:'orchard',name:'Obsthain',short:'Hain',description:'Bringt jeden Morgen 4 Früchte je Stufe.',cost:{fruit:6,wood:5,water:3}},
 {id:'well',name:'Brunnen',short:'Brunnen',description:'Ein Tageszug mehr je Stufe. Heilt morgens ein Herz.',cost:{fruit:4,wood:5,water:5}},
 {id:'tower',name:'Lichterwacht',short:'Wacht',description:'Beruhigt nachts 2 Besucher je Zug und Stufe.',cost:{fruit:3,wood:8,water:4}},
 {id:'market',name:'Marktstand',short:'Markt',description:'Bringt je Stufe 25 % mehr Punkte. Macht das Dorf lebendig.',cost:{fruit:8,wood:5,water:4}}
];
export const DAYS=['Apfelmorgen','Ein Platz am Brunnen','Lichter im Hain','Besuch im Birnental','Der Sommermarkt','Glühwürmchenabend','Das große Obstfest'];
export function random(seed){let x=seed>>>0||123456789;x^=x<<13;x^=x>>>17;x^=x<<5;return {seed:x>>>0,value:(x>>>0)/4294967296};}
function nextType(s){const r=random(s.seed);s.seed=r.seed;return Math.floor(r.value*5);}
export function adjacent(a,b){return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&a<36&&b<36&&Math.abs(a%6-b%6)+Math.abs(Math.floor(a/6)-Math.floor(b/6))===1;}
export function matches(board){const found=new Set();for(let y=0;y<6;y++)for(let x=0;x<6;x++){const i=y*6+x,t=board[i];if(t<0)continue;if(x<=3&&t===board[i+1]&&t===board[i+2]){let n=x;while(n<6&&board[y*6+n]===t)found.add(y*6+n++);}if(y<=3&&t===board[i+6]&&t===board[i+12]){let n=y;while(n<6&&board[n*6+x]===t)found.add(n++*6+x);}}return [...found].sort((a,b)=>a-b);}
export function legalMoves(board){const moves=[];for(let a=0;a<36;a++)for(const b of [a+1,a+6])if(adjacent(a,b)&&board[a]!==board[b]){const copy=[...board];[copy[a],copy[b]]=[copy[b],copy[a]];if(matches(copy).length)moves.push([a,b]);}return moves;}
export function freshBoard(s){for(let tries=0;tries<500;tries++){const b=[];for(let i=0;i<36;i++){let t;do{t=nextType(s);}while((i%6>=2&&b[i-1]===t&&b[i-2]===t)||(i>=12&&b[i-6]===t&&b[i-12]===t));b.push(t);}if(legalMoves(b).length)return b;}throw Error('Cannot create playable board');}
export function newGame(seed=Date.now(),mode='cozy'){const s={version:1,seed:seed>>>0||42,mode:mode==='brave'?'brave':'cozy',board:[],day:1,phase:'day',moves:10,hp:6,stock:{fruit:0,wood:0,water:0,light:0},buildings:{orchard:0,well:0,tower:0,market:0},score:0,visitors:0,nightTarget:0,turn:0};s.board=freshBoard(s);return s;}
export function cost(s,id){const b=BUILDINGS.find(b=>b.id===id);if(!b||s.buildings[id]>=3)return null;return Object.fromEntries(Object.entries(b.cost).map(([k,v])=>[k,v*(s.buildings[id]+1)]));}
export function canBuild(s,id){const c=cost(s,id);return s.phase==='camp'&&!!c&&Object.entries(c).every(([k,v])=>s.stock[k]>=v);}
export function build(s,id){if(!canBuild(s,id))return {ok:false,state:s};const n=structuredClone(s);for(const[k,v]of Object.entries(cost(s,id)))n.stock[k]-=v;n.buildings[id]++;return {ok:true,state:n};}
export function startNight(s){if(s.phase!=='camp')return s;const n=structuredClone(s);n.phase='night';n.moves=6;n.visitors=0;n.nightTarget=(n.mode==='cozy'?14:22)+n.day*(n.mode==='cozy'?3:4);return n;}
export function nextDay(s){if(s.phase!=='dawn')return s;const n=structuredClone(s);n.day++;n.phase='day';n.moves=10+n.buildings.well;n.stock.fruit+=n.buildings.orchard*4;n.hp=Math.min(6,n.hp+(n.buildings.well>0?1:0));n.board=freshBoard(n);return n;}
export function swap(s,a,b){
 if(!['day','night'].includes(s.phase)||!adjacent(a,b))return {ok:false,state:s,reason:'Wähle zwei Felder direkt nebeneinander.'};
 const n=structuredClone(s);[n.board[a],n.board[b]]=[n.board[b],n.board[a]];if(!matches(n.board).length)return {ok:false,state:s,reason:'Damit entsteht noch keine Dreiergruppe. Versuch einen anderen Tausch.'};
 const frames=[],counts=[0,0,0,0,0];let chain=0,removed=0;
 while(chain<100){const hit=matches(n.board);if(!hit.length)break;chain++;for(const i of hit){counts[n.board[i]]++;removed++;}frames.push({board:[...n.board],hit});for(const i of hit)n.board[i]=-1;
 for(let x=0;x<6;x++){const col=[];for(let y=5;y>=0;y--)if(n.board[y*6+x]>=0)col.push(n.board[y*6+x]);for(let y=5;y>=0;y--)n.board[y*6+x]=5-y<col.length?col[5-y]:nextType(n);}
 }
 if(matches(n.board).length)n.board=freshBoard(n);let reshuffled=false;if(!legalMoves(n.board).length){n.board=freshBoard(n);reshuffled=true;}
 const gain={fruit:counts[0]+counts[1],wood:counts[2],water:counts[3],light:counts[4]};
 n.score+=Math.round(removed*10*(1+.25*n.buildings.market)*(1+.15*(chain-1)));n.turn++;n.moves--;
 let power=0,damage=0;
 if(s.phase==='day'){for(const k of Object.keys(gain))n.stock[k]=Math.min(999,n.stock[k]+gain[k]);if(n.moves===0)n.phase='camp';}
 else {power=gain.fruit+gain.wood+gain.water+gain.light*3+n.buildings.tower*2;if(n.stock.light>0){const lights=Math.min(2,n.stock.light);power+=lights*2;n.stock.light-=lights;}n.visitors+=power;if(n.visitors>=n.nightTarget||n.moves===0){damage=Math.max(0,Math.ceil((n.nightTarget-n.visitors)/7));n.hp=Math.max(0,n.hp-damage);n.phase=n.hp===0?'lost':n.day===7?'won':'dawn';if(damage===0)n.score+=100*n.day;}}
 return {ok:true,state:n,frames,counts,gain,chain,removed,power,damage,reshuffled};
}
export function suggest(s){return legalMoves(s.board).map(([a,b])=>{const r=swap(s,a,b);const value=s.phase==='night'?r.power:r.gain.wood*1.3+r.gain.water+r.gain.fruit+r.gain.light*1.5;return {a,b,value};}).sort((a,b)=>b.value-a.value)[0]||null;}
