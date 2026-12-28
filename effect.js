// A compact logical screen, with responsive scaling handled by input.js.
const white='#fafafa',muted='#99999f',paper='#19191b',green='#51bb89',red='#f06b62';
function label(s,x,y,size=14,color=white,weight=500,align='left'){
  c.font=weight+' '+size+'px -apple-system,system-ui,sans-serif';
  c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y);
}
function line(x,y,X,Y,w,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke();
}
function grad(x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
}
function pill(x,y,w,h,title,bg=paper,fg=white){
  box(x,y,w,h,h/2,bg);text(title,x+w/2,y+h/2,14,fg);
}
function header(title){
  text(title,190,54,16,white);line(18,85,362,85,1,'#222');
}
function noise(w,h,opacity){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  const ctx=el.getContext('2d'),pixels=ctx.createImageData(w,h);
  for(let i=0;i<pixels.data.length;i+=4){
    const n=Math.random()*255;
    pixels.data.set([n,n,n,opacity],i);
  }
  ctx.putImageData(pixels,0,0);return el;
}
function stage(draw,input){
  let sx,sy,at;
  run(380,760,draw,(type,x,y)=>{
    if(type==='start'){sx=x;sy=y;at=performance.now()}
    input(type,x,y,x-sx,y-sy,(performance.now()-at)/1000);
  });
}
const senders=['Fern Press','Mira Chen','Aanya Rao','Sunday Market','Studio One','Luca Martin','The Gallery','Nina Wells'];
const subjects=['Your order is on its way','A note from Lisbon','Sunday market, 9am?','A table for two','The final proofs','A quiet afternoon','The summer show','Shall we go?'];
const grain=noise(640,450,29);
let scroll=2,target=2,start=2,unfold=0,read=false,dial=false;
stage(dt=>{
  scroll=mix(scroll,target,1-exp(-14*dt));unfold=mix(unfold,+read,1-exp(-13*dt));
  const rows=senders.map((s,i)=>({s,i,d:i-scroll})).sort((a,b)=>abs(b.d)-abs(a.d));
  for(const {s,i,d} of rows){
    const w=clamp(1-abs(d)),y=360+61*d+76*clamp(d,-1,1);
    c.save();c.translate(190,y);c.scale(.79+.21*w,.21+.79*w);
    c.globalAlpha=(1-unfold)*clamp(1-abs(d)*.13);
    const col=['#cfac8d','#e5ded0','#fcf2d2','#f8f0df','#c0daea'][i%5];
    box(-166,-83,332,166,4,col);c.drawImage(grain,-166,-83,332,166);
    label(s,-141,-46,19,'#312b23',650);label(subjects[i],-141,-17,15,'#625547');
    label((9+i)+':24',-141,56,12,'#554937');
    box(87,-63,60,44,2,grad(80,-63,148,-15,'#5f897d','#e8c478','#a45840'));
    dot(118,-44,11,'#fae3bc');
    for(let n=0;n<12;n++)dot(89+n*5,-63,1.6,col);
    c.restore();
  }
  if(unfold>.005){
    const i=round(target);
    c.save();c.translate(190,354);c.globalAlpha=unfold;
    for(let j=-1;j<2;j++){
      const k=j===0?1:unfold;
      c.save();c.translate(0,j*82*(1+k));c.scale(1,k);
      box(-156,-82,312,164,1,grad(0,-82,0,82,'#d4c9b8','#fff6e6','#f0e6d8'));c.drawImage(grain,-156,-82,312,164);
      if(j===-1){text(senders[i],0,-24,28,'#a24632');text(subjects[i],0,26,16,'#8d402f')}
      if(!j){label('Hi Nihal,',-128,-54,16,'#71362c');label('Come by the old bookshop.',-128,-10,16,'#71362c');label('I found something you’ll love.',-128,18,16,'#71362c')}
      if(j===1)label('See you there,   '+senders[i],-126,-32,15,'#71362c');
      c.restore();
    }c.restore();
  }
  for(let i=0;i<39;i++){
    const a=Math.PI+i*.039;line(380+cos(a)*108,760+sin(a)*108,380+cos(a)*119,760+sin(a)*119,1,'#666');
  }
  const a=Math.PI+scroll*.22;line(380,760,380+cos(a)*102,760+sin(a)*102,5,'#eee');
},(type,x,y,dx,dy)=>{
  if(type==='start'){start=scroll;dial=x>254&&y>630}
  if(type==='move'&&!read)target=dial?clamp(Math.atan2(760-y,380-x)/.22,0,7):clamp(start-dy/94,0,7);
  if(type==='end'){
    if(!dial&&hypot(dx,dy)<10)read=!read;
    target=round(target);
  }
});
