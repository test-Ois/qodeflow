"use client";
import { useEffect, useRef } from "react";

const planets = [
  { name:"Mercury", orbit:.13, size:2.5, speed:1.8, phase:.3, color:"#b7bec8" },
  { name:"Venus", orbit:.22, size:3.7, speed:1.25, phase:2.1, color:"#d8b98c" },
  { name:"Earth", orbit:.31, size:4.4, speed:.9, phase:4.1, color:"#6c9ed6" },
  { name:"Mars", orbit:.4, size:3.3, speed:.72, phase:1.2, color:"#c97961" },
  { name:"Jupiter", orbit:.54, size:9, speed:.38, phase:3.2, color:"#d5b28f" },
  { name:"Saturn", orbit:.68, size:7.5, speed:.27, phase:5.1, color:"#d7c69f", ring:true },
  { name:"Uranus", orbit:.81, size:5.3, speed:.19, phase:2.8, color:"#91c8d2" },
  { name:"Neptune", orbit:.94, size:5.2, speed:.14, phase:.8, color:"#648bd5" },
];

export default function HeroGalaxy() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas=ref.current, ctx=canvas?.getContext("2d");
    if(!canvas||!ctx) return;
    let w=0,h=0,t=0,raf=0,dx=0,dy=0,lastX=0,lastY=0,drag=false,selected=-1;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars=Array.from({length:220},(_,i)=>({x:((i*7919)%997)/997,y:((i*3571)%991)/991,r:.35+((i*13)%10)/12,a:.12+((i*17)%65)/100}));
    const resize=()=>{const r=canvas.getBoundingClientRect();w=r.width;h=r.height;const d=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0)};
    const draw=()=>{
      ctx.clearRect(0,0,w,h);
      const mobile=w<700,cx=w*(mobile?.5:.68)+dx,cy=h*(mobile?.54:.53)+dy,outer=Math.min(w*(mobile?.48:.34),h*.43),tilt=mobile?.52:.43;
      stars.forEach(s=>{ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(220,230,245,${s.a*(.65+.35*Math.sin(t*.02+s.x*20))})`;ctx.fill()});
      const haze=ctx.createRadialGradient(cx,cy,0,cx,cy,outer*1.25);haze.addColorStop(0,"rgba(92,119,175,.15)");haze.addColorStop(.6,"rgba(65,87,130,.045)");haze.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=haze;ctx.fillRect(0,0,w,h);
      planets.forEach((p,i)=>{const r=outer*p.orbit;ctx.beginPath();ctx.ellipse(cx,cy,r,r*tilt,0,0,Math.PI*2);ctx.strokeStyle=selected===i?"rgba(220,230,245,.55)":"rgba(192,199,209,.2)";ctx.lineWidth=selected===i?1.2:.7;ctx.stroke()});
      const sun=ctx.createRadialGradient(cx,cy,1,cx,cy,outer*.15);sun.addColorStop(0,"rgba(255,248,225,1)");sun.addColorStop(.2,"rgba(255,207,130,.7)");sun.addColorStop(1,"rgba(255,166,80,0)");ctx.fillStyle=sun;ctx.beginPath();ctx.arc(cx,cy,outer*.15,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff0cf";ctx.beginPath();ctx.arc(cx,cy,Math.max(3,outer*.025),0,Math.PI*2);ctx.fill();
      planets.forEach((p,i)=>{const a=p.phase+t*.003*p.speed,r=outer*p.orbit,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*tilt,size=Math.max(p.size*(mobile?.82:1),2.2);if(p.ring){ctx.save();ctx.translate(x,y);ctx.rotate(-.22);ctx.beginPath();ctx.ellipse(0,0,size*1.8,size*.58,0,0,Math.PI*2);ctx.strokeStyle="rgba(222,211,185,.8)";ctx.lineWidth=2;ctx.stroke();ctx.restore()}const g=ctx.createRadialGradient(x-size*.35,y-size*.4,0,x,y,size*1.3);g.addColorStop(0,"#fff");g.addColorStop(.24,p.color);g.addColorStop(1,"#171a20");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();if(selected===i){ctx.beginPath();ctx.arc(x,y,size+6,0,Math.PI*2);ctx.strokeStyle="#e6edf8";ctx.stroke();ctx.font="10px Arial";ctx.fillStyle="#e6edf8";ctx.textAlign="center";ctx.fillText(p.name.toUpperCase(),x,y-size-12)}});
      if(!reduced&&!drag)t++;if(!reduced)raf=requestAnimationFrame(draw);
    };
    const pos=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
    const down=(e:PointerEvent)=>{drag=true;const p=pos(e);lastX=p.x;lastY=p.y;canvas.setPointerCapture(e.pointerId)};
    const move=(e:PointerEvent)=>{if(!drag)return;const p=pos(e);dx=Math.max(-w*.2,Math.min(w*.2,dx+(p.x-lastX)*.55));dy=Math.max(-h*.15,Math.min(h*.15,dy+(p.y-lastY)*.55));lastX=p.x;lastY=p.y};
    const up=(e:PointerEvent)=>{if(!drag)return;const p=pos(e);if(Math.hypot(p.x-lastX,p.y-lastY)<8){const mobile=w<700,cx=w*(mobile?.5:.68)+dx,cy=h*(mobile?.54:.53)+dy,outer=Math.min(w*(mobile?.48:.34),h*.43),tilt=mobile?.52:.43;let nearest=-1,best=25;planets.forEach((pl,i)=>{const a=pl.phase+t*.003*pl.speed,r=outer*pl.orbit,d=Math.hypot(p.x-(cx+Math.cos(a)*r),p.y-(cy+Math.sin(a)*r*tilt));if(d<best){best=d;nearest=i}});selected=nearest}drag=false};
    resize();draw();const obs=new ResizeObserver(resize);obs.observe(canvas);canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);
    return()=>{cancelAnimationFrame(raf);obs.disconnect();canvas.removeEventListener("pointerdown",down);canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerup",up);canvas.removeEventListener("pointercancel",up)};
  },[]);
  return <canvas ref={ref} className="hero-galaxy" aria-label="Interactive solar system. Drag to move the galaxy and tap a planet to identify it." />;
}
