"use strict";
const $=id=>document.getElementById(id);
function fmt(v,d=3){return Number(v).toFixed(d)}
function setupCanvas(canvas){let width=canvas.width,height=canvas.height,ctx=canvas.getContext('2d');ctx.clearRect(0,0,width,height);return {ctx,w:width,h:height}}
function chartAxes(ctx,w,h,opts={}){ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);const m={l:48,r:18,t:17,b:33};ctx.strokeStyle='#d9e3f0';ctx.lineWidth=1;for(let i=0;i<=4;i++){let y=m.t+(h-m.t-m.b)*i/4;ctx.beginPath();ctx.moveTo(m.l,y);ctx.lineTo(w-m.r,y);ctx.stroke()}ctx.strokeStyle='#64748b';ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,h-m.b);ctx.lineTo(w-m.r,h-m.b);ctx.stroke();return {sx:x=>m.l+(x-opts.xmin)/(opts.xmax-opts.xmin)*(w-m.l-m.r),sy:y=>h-m.b-(y-opts.ymin)/(opts.ymax-opts.ymin)*(h-m.t-m.b)}}
function curve(ctx,sx,sy,fn,xmin,xmax,color='#2563eb',lw=2.5){ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=lw;let started=false;for(let i=0;i<=240;i++){let x=xmin+(xmax-xmin)*i/240,y=fn(x);if(!Number.isFinite(y)){started=false;continue}if(!started){ctx.moveTo(sx(x),sy(y));started=true}else ctx.lineTo(sx(x),sy(y))}ctx.stroke()}
function point(ctx,x,y,r=5,color='#2563eb'){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()}
function setText(id,v){$(id).textContent=v}
function saveProgress(key){try{localStorage.setItem('module0_'+key,'done')}catch(e){}}
