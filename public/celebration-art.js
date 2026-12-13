import confetti from './vendor/canvas-confetti-1.9.4.js';

export const EFFECTS=[
  {id:'fireworks',name:'烟火微光',icon:'✿',color:'gold'},
  {id:'stars',name:'星点轻落',icon:'·',color:'lavender'},
  {id:'balloons',name:'纸气球',icon:'○',color:'peach'},
  {id:'hearts',name:'小小心意',icon:'♡',color:'rose'},
  {id:'petals',name:'花瓣轻雨',icon:'❀',color:'rose'},
  {id:'ribbons',name:'彩纸飘带',icon:'≈',color:'gold'},
  {id:'bubbles',name:'轻盈泡泡',icon:'◌',color:'aqua'},
  {id:'butterflies',name:'彩蝶掠过',icon:'◇',color:'lavender'},
  {id:'planes',name:'纸飞机',icon:'↗',color:'sage'},
  {id:'fireflies',name:'林间萤火',icon:'◎',color:'sage'},
];
const PALETTE=['#cc9184','#d4ae64','#7c9c82','#8d98b0','#88a5ae'];
const customShapes={};
function shape(name,path){if(!customShapes[name])customShapes[name]=confetti.shapeFromPath({path});return customShapes[name];}
const heart=()=>shape('heart','M 0 5 C -13 -5 -9 -15 0 -8 C 9 -15 13 -5 0 5 Z');
const petal=()=>shape('petal','M 0 -10 C 11 -8 13 0 3 10 C -10 9 -12 -2 0 -10 Z');
const ribbon=()=>shape('ribbon','M -2 -10 L 2 -10 L 2 10 L -2 10 Z');
const rand=(a,b)=>a+Math.random()*(b-a),clamp=v=>Math.max(0,Math.min(1,v));

/** Each call returns a disposer; no interval, worker or external asset survives it. */
export function playCelebration(layer,id,{duration=3000}={}){
  const canvas=document.createElement('canvas');layer.append(canvas);
  const width=innerWidth,height=innerHeight,compact=width<600;
  let raf=0,closed=false,burst=null,timers=[];
  const later=(fn,ms)=>timers.push(setTimeout(()=>{if(!closed)fn();},ms));
  if(['fireworks','stars','hearts','petals','ribbons'].includes(id)){
    burst=confetti.create(canvas,{resize:true,useWorker:false,disableForReducedMotion:true});
    const base={colors:PALETTE,particleCount:compact?22:34,ticks:150,decay:.94,gravity:.55,scalar:.75};
    if(id==='fireworks'){
      [[.26,.38,0],[.72,.32,340],[.5,.46,700]].forEach(([x,y,delay])=>later(()=>{
        burst({...base,spread:360,startVelocity:compact?13:19,origin:{x,y},shapes:['circle'],gravity:.22,scalar:.6});
      },delay));
    }else if(id==='stars'){
      for(let i=0;i<5;i++)later(()=>burst({...base,particleCount:compact?10:15,shapes:['circle'],spread:58,startVelocity:7,origin:{x:.2+i*.15,y:.12},gravity:.48,scalar:rand(.55,.85),colors:['#d4ae64','#b8a894','#7c9c82']}),i*170);
    }else if(id==='hearts'){
      const shapes=[heart()];
      for(let i=0;i<3;i++)later(()=>burst({...base,shapes,colors:['#c48289','#dfb0b5','#cfa0a6','#e6c6c4'],particleCount:compact?10:16,origin:{x:.5,y:.66},spread:64,startVelocity:18+i*3,gravity:.3,scalar:rand(.42,.7)}),i*230);
    }else if(id==='petals'){
      const shapes=[petal()];
      for(let i=0;i<6;i++)later(()=>burst({...base,shapes,colors:['#dfb0b5','#eed0cf','#d6c4b8','#e5c5b4'],particleCount:compact?7:11,origin:{x:rand(.12,.88),y:.05},angle:250,spread:48,startVelocity:6,gravity:.32,drift:.45,scalar:rand(.75,1.1)}),i*200);
    }else{
      const shapes=[ribbon(),'circle'];
      for(const [x,angle] of [[.1,62],[.9,118]])burst({...base,shapes,origin:{x,y:.68},angle,spread:46,startVelocity:compact?24:34,particleCount:compact?24:36,gravity:.65,scalar:.6});
    }
  }else{
    const ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);
    const count={balloons:6,bubbles:14,butterflies:compact?6:9,planes:5,fireflies:compact?18:28}[id]||14;
    const particles=Array.from({length:count},(_,i)=>({i,x:rand(.08,.92),y:rand(.15,.8),r:rand(11,22),phase:rand(0,Math.PI*2),delay:rand(0,.16),color:PALETTE[i%PALETTE.length]}));
    const start=performance.now();
    function frame(at){
      if(closed)return;
      const t=clamp((at-start)/duration);ctx.clearRect(0,0,width,height);
      for(const p of particles){
        const u=clamp((t-p.delay)/(1-p.delay));if(!u)continue;
        const alpha=clamp(u*7)*clamp((1-u)*5);ctx.save();ctx.globalAlpha=alpha;
        if(id==='balloons'){
          const x=(p.i+.55)/count*width+Math.sin(u*4+p.phase)*10,y=height+50-u*(height*.84+100),r=compact?15:21;
          ctx.strokeStyle='#8f887770';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y+r*1.22);ctx.bezierCurveTo(x-10,y+58,x+10,y+68,x-4,y+96);ctx.stroke();
          ctx.fillStyle=p.color;ctx.strokeStyle='#5c4f4244';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,r,r*1.2,Math.sin(u*4)*.08,0,Math.PI*2);ctx.fill();ctx.stroke();
          ctx.beginPath();ctx.moveTo(x,y+r*1.16);ctx.lineTo(x-2.8,y+r*1.36);ctx.lineTo(x+2.8,y+r*1.36);ctx.closePath();ctx.fill();
          ctx.strokeStyle='#fcf9f099';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(x-r*.28,y-r*.3,r*.26,r*.38,-.2,Math.PI,Math.PI*1.65);ctx.stroke();
        }else if(id==='bubbles'){
          const x=p.x*width+Math.sin(u*5+p.phase)*18,y=height*(1.04-u*.8)-p.i*7,r=p.r*(compact?.8:1);
          ctx.fillStyle=p.color+'1e';ctx.strokeStyle=p.color+'95';ctx.lineWidth=1;
          ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();
          ctx.strokeStyle='#fffdf8cc';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,r*.74,Math.PI*1.1,Math.PI*1.45);ctx.stroke();
        }else if(id==='butterflies'){
          const x=p.x*width+Math.sin(u*5+p.phase)*width*.11,y=height*(.78-u*.5)+Math.cos(u*4+p.phase)*26,size=compact?11:15;
          ctx.translate(x,y);ctx.rotate(Math.sin(u*6+p.phase)*.22);ctx.scale(.35+Math.abs(Math.sin(u*18+p.phase))*.65,1);
          for(const side of [-1,1]){ctx.save();ctx.scale(side,1);ctx.fillStyle=p.color+'d8';ctx.strokeStyle='#5d504466';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(size*.1,-size*1.6,size*1.9,-size*1.6,size*1.3,-size*.1);ctx.bezierCurveTo(size*1.8,size*1.1,size*.4,size*1.5,0,0);ctx.fill();ctx.stroke();ctx.restore();}
          ctx.fillStyle='#5c564c';ctx.beginPath();ctx.ellipse(0,0,1.4,size*.55,0,0,Math.PI*2);ctx.fill();
        }else if(id==='planes'){
          const v=clamp(u*1.25),pos=w=>[-40+w*(width+80),height*(.66-p.i*.07)-Math.sin(w*Math.PI)*height*.19];
          const [x,y]=pos(v),r=compact?12:16;
          ctx.strokeStyle=p.color+'80';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();
          for(let s=0;s<=8;s++){const [tx,ty]=pos(Math.max(0,v-s*.018));s?ctx.lineTo(tx,ty):ctx.moveTo(tx,ty);}
          ctx.stroke();ctx.setLineDash([]);ctx.translate(x,y);ctx.rotate(-.2+v*.22);
          ctx.fillStyle='#fcf9f0';ctx.strokeStyle=p.color;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(r*1.45,-r*.65);ctx.lineTo(-r*1.2,-r*.22);ctx.lineTo(-r*.28,r*.14);ctx.lineTo(-r*.1,r*.92);ctx.closePath();ctx.fill();ctx.stroke();
          ctx.fillStyle=p.color+'88';ctx.beginPath();ctx.moveTo(r*1.45,-r*.65);ctx.lineTo(-r*.28,r*.14);ctx.lineTo(-r*.1,r*.92);ctx.closePath();ctx.fill();ctx.stroke();
        }else{
          const x=p.x*width+Math.sin(u*3+p.phase)*30,y=height*(.74-u*.34)+Math.cos(u*5+p.phase)*24,glow=.55+.45*Math.sin(u*9+p.phase),r=p.i%3?2.2:3.2;
          ctx.globalAlpha*=glow;const g=ctx.createRadialGradient(x,y,0,x,y,15);g.addColorStop(0,'#d9bc6b90');g.addColorStop(.4,'#e3d19a38');g.addColorStop(1,'#efe6b500');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,15,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#f7ecc2';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
        }
        ctx.restore();
      }
      if(t<1)raf=requestAnimationFrame(frame);
    }
    raf=requestAnimationFrame(frame);
  }
  return ()=>{closed=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);burst?.reset();canvas.remove();};
}
