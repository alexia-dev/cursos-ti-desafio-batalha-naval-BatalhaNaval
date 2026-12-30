import {sizes,empty,place,randomBoard,shoot,remaining,cpuMove} from './rules.js';
let own,enemy,placed,vertical,msg;
const root=document.querySelector('#game'),status=document.querySelector('#status');
function start(){own=empty();enemy=randomBoard();placed=0;vertical=false;msg='Posicione o navio de 3 casas.';render()}
function grid(b,hidden,tap,title){const section=document.createElement('section'),h=document.createElement('h2'),g=document.createElement('div');h.textContent=title;g.className='grid naval';section.append(h,g);
 b.forEach((v,i)=>{const x=document.createElement('button');x.className='cell naval-cell v'+(hidden&&v===1?0:v);x.textContent=v===2?'✕':v===3?'○':v===1&&!hidden?'■':'·';x.setAttribute('aria-label','abcdefgh'[i%8]+(Math.floor(i/8)+1));x.disabled=!tap||v>=2;x.onclick=()=>tap(i);g.append(x)});return section}
function render(){root.replaceChildren();status.textContent=msg;const done=placed===3&&(remaining(own)===0||remaining(enemy)===0);
 document.querySelector('#mode').textContent=vertical?'Vertical':'Horizontal';document.querySelector('#mode').hidden=placed===3;
 root.append(grid(own,false,placed<3?(i)=>{if(place(own,Math.floor(i/8),i%8,sizes[placed],vertical)){placed++;msg=placed===3?'Ataque o radar inimigo.':'Posicione navio de '+sizes[placed]+' casas.';}else msg='Posição inválida. Tente outra.';render()}:null,'Sua frota'));
 if(placed===3)root.append(grid(enemy,!done,done?null:i=>{const result=shoot(enemy,i);if(result===null)return;msg=result?'Acertou!':'Água!';if(remaining(enemy)){const cpu=cpuMove(own);msg+=' CPU: '+(cpu?.hit?'acertou':'errou')+'.'}if(!remaining(enemy))msg='Vitória!';else if(!remaining(own))msg='Derrota!';render()},'Radar inimigo'));
}
document.querySelector('#reset').onclick=start;document.querySelector('#undo').textContent='Frota aleatória';document.querySelector('#undo').onclick=()=>{if(placed===3)return;own=randomBoard();placed=3;msg='Ataque o radar inimigo.';render()};document.querySelector('#mode').onclick=()=>{vertical=!vertical;render()};start();
