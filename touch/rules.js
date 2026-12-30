export const sizes=[3,2,2], size=8;
export const empty=()=>Array(64).fill(0);
export function positions(r,c,len,v){if(r<0||c<0||r>=8||c>=8||r+(v?len-1:0)>=8||c+(!v?len-1:0)>=8)return [];return Array.from({length:len},(_,i)=>(r+(v?i:0))*8+c+(!v?i:0))}
export function place(b,r,c,len,v){const cells=positions(r,c,len,v);if(cells.length!==len||cells.some(x=>b[x]))return false;cells.forEach(x=>b[x]=1);return true}
export function randomBoard(rng=Math.random){const b=empty();for(const len of sizes){const opts=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)for(const v of [false,true]){const cells=positions(r,c,len,v);if(cells.length===len&&cells.every(x=>b[x]===0))opts.push([r,c,v])}const [r,c,v]=opts[Math.floor(rng()*opts.length)];place(b,r,c,len,v)}return b}
export function shoot(b,i){if(i<0||i>=64||b[i]>1)return null;const hit=b[i]===1;b[i]=hit?2:3;return hit}
export const remaining=b=>b.filter(x=>x===1).length;
export function cpuMove(b,rng=Math.random){const opts=b.map((v,i)=>v<2?i:-1).filter(i=>i>=0);if(!opts.length)return null;const i=opts[Math.floor(rng()*opts.length)];return {i,hit:shoot(b,i)}}
