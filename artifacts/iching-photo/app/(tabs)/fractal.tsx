import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import Colors from "@/constants/colors";
import { BackgroundArt } from "@/components/BackgroundArt";
import { OracleAnimation } from "@/components/OracleAnimation";
import { AnimationToggle } from "@/components/AnimationToggle";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { ReadingExportModal } from "@/components/ReadingExportModal";
import { useIChing, LineValue } from "@/context/IChingContext";
import { useTypography } from "@/context/TypographyContext";

const { width: SCREEN_W } = Dimensions.get("window");
const CANVAS_SIZE = Math.min(SCREEN_W - 40, 380);

type FractalType =
  | "flow" | "spiral" | "tree" | "julia" | "labyrinth" | "mandelbrot" | "fern"
  | "rainbow" | "neon" | "psychedelic" | "plasma" | "galaxy" | "prism" | "fire";

const FRACTAL_GROUPS: { label: string; types: FractalType[] }[] = [
  {
    label: "Classic",
    types: ["flow", "spiral", "tree", "julia", "labyrinth", "mandelbrot", "fern"],
  },
  {
    label: "Vivid",
    types: ["rainbow", "neon", "psychedelic", "plasma", "galaxy", "prism", "fire"],
  },
];

const FRACTAL_LABELS: Record<FractalType, string> = {
  flow: "Flow Field",
  spiral: "Spiral",
  tree: "Tree",
  julia: "Julia Set",
  labyrinth: "Labyrinth",
  mandelbrot: "Mandelbrot",
  fern: "Barnsley Fern",
  rainbow: "Rainbow",
  neon: "Neon",
  psychedelic: "Psychedelic",
  plasma: "Plasma",
  galaxy: "Galaxy",
  prism: "Prism",
  fire: "Fire",
};

function buildFractalHtml(isDark: boolean): string {
  const bg = isDark ? "#0D0D0D" : "#FAF6EC";
  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { background:${bg}; display:flex; align-items:center; justify-content:center; width:100vw; height:100vh; }
canvas { display:block; touch-action:none; }
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
var canvas=document.getElementById('c');
var ctx=canvas.getContext('2d');
var SIZE=Math.min(window.innerWidth,window.innerHeight);
canvas.width=SIZE; canvas.height=SIZE;
ctx.fillStyle='${bg}';
ctx.fillRect(0,0,SIZE,SIZE);

var fractalType='flow';
var lastX=SIZE/2,lastY=SIZE/2,lastPressure=1.0;
var isDrawing=false;
var N_POINTS=60000;

function hslToRgb(h,s,l){
  h=(h%360+360)%360; h/=360;
  var r,g,b;
  if(s===0){r=g=b=l;}else{
    var q=l<0.5?l*(1+s):l+s-l*s;var p=2*l-q;
    var hue2=function(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};
    r=hue2(p,q,h+1/3);g=hue2(p,q,h);b=hue2(p,q,h-1/3);
  }
  return {r:Math.round(r*255),g:Math.round(g*255),b:Math.round(b*255)};
}

/* ── Classic fractal types ──────────────────────── */
function drawFlow(){
  for(var i=0;i<4000;i++){
    var rx=Math.random()*SIZE,ry=Math.random()*SIZE;
    var angle=Math.sin((rx+lastX)*0.01)+Math.cos((ry+lastY)*0.01);
    angle*=0.5+lastPressure;
    var segLen=12;
    var x2=rx+segLen*Math.cos(angle),y2=ry+segLen*Math.sin(angle);
    var hue=((rx+ry)*0.2+angle*50)%360;
    ctx.strokeStyle='hsl('+hue+',100%,50%)';
    ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(x2,y2);ctx.stroke();
  }
}

function drawSpiral(){
  var cx=lastX,cy=lastY;
  var swirlFactor=0.08;
  var angleIncrement=swirlFactor+0.06*lastPressure;
  var radiusIncrement=0.05+0.06*lastPressure;
  var angle=0,radius=0;
  for(var i=0;i<N_POINTS;i++){
    var x=cx+radius*Math.cos(angle),y=cy+radius*Math.sin(angle);
    var hue=(i*0.5)%360;
    ctx.fillStyle='hsl('+hue+',100%,50%)';
    ctx.fillRect(x,y,1.5,1.5);
    var sign=Math.random()<0.5?-1:1;
    ctx.fillRect(x+sign*0.03*radius*Math.cos(angle*2),y+sign*0.03*radius*Math.sin(angle*2),1.5,1.5);
    angle+=angleIncrement;radius+=radiusIncrement;
  }
}

function drawTree(){
  var startX=lastX,startY=lastY;
  var trunkLen=(50+Math.random()*40)*lastPressure;
  function branch(x1,y1,len,angleDeg,d,aVar,bFactor){
    if(d<=0)return;
    var rad=Math.PI/180*angleDeg;
    var x2=x1+len*Math.cos(rad),y2=y1+len*Math.sin(rad);
    ctx.strokeStyle='hsl('+(d*40)%360+',100%,60%)';
    ctx.lineWidth=Math.max(1,d*0.5);
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    var newLen=len*bFactor;
    var off=Math.random()*aVar;
    branch(x2,y2,newLen,angleDeg-off,d-1,aVar,bFactor);
    branch(x2,y2,newLen,angleDeg+off,d-1,aVar,bFactor);
    if(Math.random()>0.5)branch(x2,y2,newLen*0.8,angleDeg,d-1,aVar,bFactor);
  }
  branch(startX,startY,trunkLen,-90,10,20+15*lastPressure,0.7+0.2*(lastPressure-1));
  ctx.lineWidth=1;
}

function drawJulia(){
  var maxIter=80;
  var zoom=1.5+lastPressure;
  var cr=-0.7+lastX/SIZE*0.4;
  var ci=0.27+lastY/SIZE*0.2;
  var W=canvas.width,H=canvas.height;
  var imgData=ctx.createImageData(W,H);
  var d=imgData.data,idx=0;
  for(var py=0;py<H;py++){
    for(var px=0;px<W;px++){
      var zx=(px-W/2)/(0.5*zoom*W),zy=(py-H/2)/(0.5*zoom*H);
      var iter=0;
      while(iter<maxIter&&zx*zx+zy*zy<4){var xt=zx*zx-zy*zy+cr;zy=2*zx*zy+ci;zx=xt;iter++;}
      var hue=(iter*15)%360;
      var col=hslToRgb(hue,1,iter<maxIter?0.5:0);
      d[idx++]=col.r;d[idx++]=col.g;d[idx++]=col.b;d[idx++]=255;
    }
  }
  ctx.putImageData(imgData,0,0);
}

function drawLabyrinth(){
  var cx=Math.floor(lastX),cy=Math.floor(lastY);
  var step=5,dir=0,x=cx,y=cy,hue=Math.random()*360;
  ctx.lineWidth=1.5;
  for(var i=0;i<600;i++){
    hue+=3;ctx.strokeStyle='hsl('+(hue%360)+',100%,50%)';
    var nx=x,ny=y;
    if(dir===0)nx=x+step;else if(dir===1)ny=y+step;
    else if(dir===2)nx=x-step;else ny=y-step;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);ctx.stroke();
    x=nx;y=ny;if(i%2===0)step+=5;dir=(dir+1)%4;
  }
  ctx.lineWidth=1;
}

function drawMandelbrot(){
  var W=canvas.width,H=canvas.height;
  var maxIter=200;
  var zoom=2+Math.random()*2;
  var offX=Math.random()*1-1,offY=Math.random()*1-1;
  var imgData=ctx.createImageData(W,H);
  var d=imgData.data,idx=0;
  for(var py=0;py<H;py++){
    var cy2=(py-H/2)/(0.5*zoom*H)+offY;
    for(var px=0;px<W;px++){
      var cx2=(px-W/2)/(0.5*zoom*W)+offX;
      var zx=0,zy=0,iter=0;
      while(iter<maxIter){var xt=zx*zx-zy*zy+cx2;zy=2*zx*zy+cy2;zx=xt;if(zx*zx+zy*zy>4)break;iter++;}
      var hue=(iter*100)%360;
      var col=hslToRgb(hue,1,0.5);
      d[idx++]=col.r;d[idx++]=col.g;d[idx++]=col.b;d[idx++]=255;
    }
  }
  ctx.putImageData(imgData,0,0);
}

function drawFern(){
  ctx.fillStyle='rgba(0,0,0,0.08)';ctx.fillRect(0,0,SIZE,SIZE);
  var cx=SIZE/2,cy=SIZE/2;
  var rotAngle=((lastX/SIZE)*Math.PI*2)+((lastY/SIZE)*Math.PI*2);
  var cosA=Math.cos(rotAngle),sinA=Math.sin(rotAngle);
  var scale=(SIZE/11)*(0.7+lastPressure*0.5);
  var x=0,y=0;
  for(var i=0;i<N_POINTS;i++){
    var r=Math.random();var nx,ny;
    if(r<0.01){nx=0;ny=0.16*y;}
    else if(r<0.86){nx=0.85*x+0.04*y;ny=-0.04*x+0.85*y+1.6;}
    else if(r<0.93){nx=0.2*x-0.26*y;ny=0.23*x+0.22*y+1.6;}
    else{nx=-0.15*x+0.28*y;ny=0.26*x+0.24*y+0.44;}
    x=nx;y=ny;
    var fx=x*scale,fy=-(y-5)*scale;
    var rx=fx*cosA-fy*sinA+cx;
    var ry=fx*sinA+fy*cosA+cy;
    var hue=((i*0.018)+rotAngle*(180/Math.PI)*0.5)%360;
    ctx.fillStyle='hsl('+hue+',75%,50%)';
    ctx.fillRect(Math.floor(rx),Math.floor(ry),1.5,1.5);
  }
}

/* ── Vivid fractal types ────────────────────────── */

/* Rainbow — vibrant curved flow field */
function drawRainbow(){
  ctx.lineWidth=2.2;
  for(var i=0;i<5000;i++){
    var rx=Math.random()*SIZE,ry=Math.random()*SIZE;
    var dx=rx-lastX,dy=ry-lastY;
    var dist=Math.sqrt(dx*dx+dy*dy);
    var angle=Math.atan2(dy,dx)*0.3+Math.sin(dist*0.016)*Math.PI*2+lastPressure*0.4;
    var x2=rx+14*Math.cos(angle),y2=ry+14*Math.sin(angle);
    var hue=(dist*0.65+i*0.038)%360;
    ctx.strokeStyle='hsl('+hue+',100%,56%)';
    ctx.globalAlpha=0.72;
    ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(x2,y2);ctx.stroke();
  }
  ctx.globalAlpha=1;ctx.lineWidth=1;
}

/* Neon — glowing concentric rings + starburst streaks */
function drawNeon(){
  var COLS=['#FF0066','#00FFCC','#FF8800','#AA00FF','#00DDFF','#FF4400','#88FF00'];
  var numR=6+Math.floor(lastPressure*5);
  for(var i=0;i<numR;i++){
    var r=16+i*(SIZE*0.07)*(0.55+lastPressure*0.45);
    ctx.strokeStyle=COLS[i%COLS.length];
    ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(lastX,lastY,r,0,Math.PI*2);ctx.stroke();
  }
  var numS=36;
  for(var j=0;j<numS;j++){
    var ang=(j/numS)*Math.PI*2;
    var len=(SIZE*0.46)*(0.35+Math.random()*0.65);
    var hue=(j/numS)*360;
    ctx.strokeStyle='hsl('+hue+',100%,60%)';
    ctx.lineWidth=1.5;
    ctx.globalAlpha=0.62;
    ctx.beginPath();
    ctx.moveTo(lastX,lastY);
    ctx.lineTo(lastX+len*Math.cos(ang),lastY+len*Math.sin(ang));
    ctx.stroke();
  }
  ctx.globalAlpha=1;ctx.lineWidth=1;
}

/* Psychedelic — full-screen interference pattern */
function drawPsychedelic(){
  var imgData=ctx.createImageData(SIZE,SIZE);
  var d=imgData.data,idx=0;
  var ox=lastX/SIZE,oy=lastY/SIZE;
  for(var y=0;y<SIZE;y++){
    for(var x=0;x<SIZE;x++){
      var u=x/SIZE,v=y/SIZE;
      var v1=Math.sin((u-ox)*14+(v-oy)*9);
      var v2=Math.sin(Math.sqrt((u-ox)*(u-ox)+(v-oy)*(v-oy))*22);
      var v3=Math.sin(u*11-v*7+(ox+oy)*Math.PI*3);
      var v4=Math.sin((u*u+v*v)*16);
      var val=(v1+v2+v3+v4)/4;
      var hue=((val+1)*180+ox*360)%360;
      var lit=0.44+val*0.17;
      var col=hslToRgb(hue,0.92,Math.max(0.1,Math.min(0.88,lit)));
      d[idx++]=col.r;d[idx++]=col.g;d[idx++]=col.b;d[idx++]=255;
    }
  }
  ctx.putImageData(imgData,0,0);
}

/* Plasma — electric sine-wave plasma */
function drawPlasma(){
  var imgData=ctx.createImageData(SIZE,SIZE);
  var d=imgData.data,idx=0;
  var ox=(lastX/SIZE)*4-2,oy=(lastY/SIZE)*4-2;
  for(var y=0;y<SIZE;y++){
    for(var x=0;x<SIZE;x++){
      var nx=x/SIZE*4-2+ox*0.38,ny=y/SIZE*4-2+oy*0.38;
      var v=Math.sin(nx*2.3)+Math.sin(ny*2.3)+Math.sin((nx+ny)*1.55)+Math.sin(Math.sqrt(nx*nx+ny*ny+0.5)*2.4);
      var hue=((v+2)*90)%360;
      var col=hslToRgb(hue,1,0.52);
      d[idx++]=col.r;d[idx++]=col.g;d[idx++]=col.b;d[idx++]=255;
    }
  }
  ctx.putImageData(imgData,0,0);
}

/* Galaxy — spiral galaxy with colored star clusters */
function drawGalaxy(){
  ctx.fillStyle='rgba(0,0,0,0.16)';ctx.fillRect(0,0,SIZE,SIZE);
  var cx=SIZE/2,cy=SIZE/2;
  var numArms=2+Math.floor(lastX/SIZE*4);
  var N=14000;
  for(var i=0;i<N;i++){
    var t=i/N;
    var arm=i%numArms;
    var r=t*SIZE*0.47;
    var twist=t*Math.PI*10*(0.55+lastPressure*0.45);
    var spread=(Math.random()-0.5)*r*0.22;
    var a=twist+arm*(Math.PI*2/numArms)+lastY/SIZE*Math.PI;
    var px=cx+(r+spread)*Math.cos(a);
    var py=cy+(r+spread)*Math.sin(a);
    var hue=(t*300+arm*130+lastX*0.4)%360;
    var bri=38+Math.random()*55;
    ctx.fillStyle='hsl('+hue+',100%,'+bri+'%)';
    var ps=Math.random()<0.9?1:2;
    ctx.fillRect(px,py,ps,ps);
  }
}

/* Prism — radial kaleidoscope geometry */
function drawPrism(){
  var cx=lastX,cy=lastY;
  var segs=6+Math.floor(lastPressure*8);
  var aStep=(Math.PI*2)/segs;
  var maxR=SIZE*0.58;
  for(var s=0;s<segs;s++){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(s*aStep);
    for(var r=0;r<maxR;r+=6){
      var hue=(r*360/maxR+s*55+lastY*0.4)%360;
      var w=Math.abs(Math.sin(r*0.046+lastX/SIZE*Math.PI)*9)+1.5;
      ctx.fillStyle='hsl('+hue+',100%,55%)';
      ctx.globalAlpha=0.32;
      ctx.fillRect(r,-w/2,4.5,w);
    }
    ctx.restore();
  }
  ctx.globalAlpha=1;
}

/* Fire — upward flowing fire coral particles */
function drawFire(){
  ctx.fillStyle='rgba(0,0,0,0.13)';ctx.fillRect(0,0,SIZE,SIZE);
  var cx=lastX,cy=lastY;
  var N=4000;
  for(var i=0;i<N;i++){
    var ang=Math.random()*Math.PI*2;
    var r=Math.random()*SIZE*0.44;
    var px=cx+r*Math.cos(ang)+(Math.random()-0.5)*r*0.18;
    var py=cy-r*(0.55+Math.random()*0.5)+(Math.random()-0.5)*r*0.12;
    var t=r/(SIZE*0.44);
    var hue=30-t*24;
    var sat=95+Math.random()*5;
    var lit=56-t*22;
    ctx.fillStyle='hsl('+hue+','+sat+'%,'+lit+'%)';
    ctx.globalAlpha=(1-t)*0.8+0.08;
    var ps=(1-t)*3.5+0.5;
    ctx.fillRect(px,py,ps,ps);
  }
  ctx.globalAlpha=1;
}

/* ── Dispatch ────────────────────────────────────── */
function draw(){
  switch(fractalType){
    case 'flow':drawFlow();break;
    case 'spiral':drawSpiral();break;
    case 'tree':drawTree();break;
    case 'julia':drawJulia();break;
    case 'labyrinth':drawLabyrinth();break;
    case 'mandelbrot':drawMandelbrot();break;
    case 'fern':drawFern();break;
    case 'rainbow':drawRainbow();break;
    case 'neon':drawNeon();break;
    case 'psychedelic':drawPsychedelic();break;
    case 'plasma':drawPlasma();break;
    case 'galaxy':drawGalaxy();break;
    case 'prism':drawPrism();break;
    case 'fire':drawFire();break;
  }
}

function getPixelData(){
  var imgData=ctx.getImageData(0,0,canvas.width,canvas.height);
  var d=imgData.data;
  var total=0;
  for(var i=0;i<d.length;i+=4){total+=d[i]+d[i+1]+d[i+2];}
  window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'pixels',total:total}));
}

function clearCanvas(){
  ctx.fillStyle='${bg}';
  ctx.fillRect(0,0,SIZE,SIZE);
  window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'cleared'}));
}

function getCanvasDataURL(){
  var url=canvas.toDataURL('image/png');
  window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'dataurl',url:url}));
}

canvas.addEventListener('touchstart',function(e){
  e.preventDefault();isDrawing=true;
  var t=e.touches[0];
  var rect=canvas.getBoundingClientRect();
  var tOff=(Date.now()%1000)/1000;
  lastX=t.clientX-rect.left+tOff;lastY=t.clientY-rect.top+tOff;
  lastPressure=t.force>0?t.force:1.0;
  draw();
},{passive:false});

canvas.addEventListener('touchmove',function(e){
  if(!isDrawing)return;
  e.preventDefault();
  var t=e.touches[0];
  var rect=canvas.getBoundingClientRect();
  var tOff=(Date.now()%1000)/1000;
  lastX=t.clientX-rect.left+tOff;lastY=t.clientY-rect.top+tOff;
  lastPressure=t.force>0?t.force:1.0;
  draw();
},{passive:false});

canvas.addEventListener('mousedown',function(e){
  isDrawing=true;
  var rect=canvas.getBoundingClientRect();
  var tOff=(Date.now()%1000)/1000;
  lastX=e.clientX-rect.left+tOff;lastY=e.clientY-rect.top+tOff;
  draw();
});
canvas.addEventListener('mousemove',function(e){
  if(!isDrawing)return;
  var rect=canvas.getBoundingClientRect();
  var tOff=(Date.now()%1000)/1000;
  lastX=e.clientX-rect.left+tOff;lastY=e.clientY-rect.top+tOff;
  draw();
});
document.addEventListener('mouseup',function(){isDrawing=false;});
document.addEventListener('touchend',function(){isDrawing=false;});

window.addEventListener('message',function(e){
  try{
    var msg=JSON.parse(e.data);
    if(msg.type==='setFractal'){fractalType=msg.fractalType;}
    if(msg.type==='clear'){clearCanvas();}
    if(msg.type==='getDataURL'){getCanvasDataURL();}
    if(msg.type==='getPixels'){getPixelData();}
  }catch(err){}
});
</script>
</body>
</html>`;
}

export default function FractalScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { buildReading, saveReading, animationsEnabled } = useIChing();
  const { T } = useTypography();

  const webviewRef = useRef<any>(null);
  const pendingReading = useRef<ReturnType<typeof buildReading> | null>(null);
  const animationsEnabledRef = useRef(animationsEnabled);
  animationsEnabledRef.current = animationsEnabled;
  const pendingExportRef = useRef(false);

  const [fractalType, setFractalType] = useState<FractalType>("flow");
  const [reading, setReading] = useState<ReturnType<typeof buildReading> | null>(null);
  const [saved, setSaved] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [exportVisible, setExportVisible] = useState(false);
  const [exportSourceUri, setExportSourceUri] = useState<string | undefined>(undefined);

  const isDark = (scheme ?? "dark") === "dark";
  const fractalHtml = useMemo(() => buildFractalHtml(isDark), [isDark]);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleWebViewMessage = useCallback(
    (event: any) => {
      try {
        const msg = JSON.parse(event.nativeEvent.data);

        if (msg.type === "pixels") {
          const total: number = msg.total;
          const modValue = total % 262144;
          const octalStr = modValue.toString(8).padStart(6, "0");
          const digitToLine: Record<string, number> = {
            "0": 6, "1": 7, "2": 7, "3": 7,
            "4": 8, "5": 8, "6": 8, "7": 9,
          };
          const lineNumbers = Array.from(octalStr).map((d) => digitToLine[d]);
          const lines: LineValue[] = [];
          const changedLines: LineValue[] = [];
          lineNumbers.forEach((num) => {
            if (num === 6) { lines.push("open"); changedLines.push("closed"); }
            else if (num === 7) { lines.push("closed"); changedLines.push("closed"); }
            else if (num === 8) { lines.push("open"); changedLines.push("open"); }
            else if (num === 9) { lines.push("closed"); changedLines.push("open"); }
          });
          const r = buildReading(lines, changedLines, "fractal");
          if (animationsEnabledRef.current) {
            pendingReading.current = r;
          } else {
            setReading(r);
            setSaved(false);
            setIsAnimating(false);
          }
        }

        if (msg.type === "dataurl" && pendingExportRef.current) {
          pendingExportRef.current = false;
          setExportSourceUri(msg.url);
          setExportVisible(true);
        }
      } catch {}
    },
    [buildReading]
  );

  const sendMsg = (msg: object) => {
    if (webviewRef.current) {
      webviewRef.current.postMessage(JSON.stringify(msg));
    }
  };

  const handleFractalTypeChange = (type: FractalType) => {
    setFractalType(type);
    sendMsg({ type: "setFractal", fractalType: type });
  };

  const handleClear = () => {
    sendMsg({ type: "clear" });
    setReading(null);
    setSaved(false);
    pendingReading.current = null;
  };

  const handleGetHexagram = () => {
    if (isAnimating) return;
    pendingReading.current = null;
    sendMsg({ type: "getPixels" });
    setIsAnimating(true);
    setAnimKey((k) => k + 1);
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
    if (pendingReading.current) {
      setReading(pendingReading.current);
      setSaved(false);
      pendingReading.current = null;
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  };

  const handleSave = async () => {
    if (!reading) return;
    await saveReading(reading);
    setSaved(true);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleShare = async () => {
    if (!reading) return;
    const date = new Date(reading.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    let text = `🀿 I Ching — Fractal Oracle · ${date}\n\nHexagram ${reading.primaryHexagram.number}: ${reading.primaryHexagram.name}\n`;
    if (reading.primaryHexagram.judgement) text += `\nJudgement:\n${reading.primaryHexagram.judgement}\n`;
    if (reading.primaryHexagram.image) text += `\nImage:\n${reading.primaryHexagram.image}\n`;
    if (reading.changedHexagram) text += `\nTransforms To: ${reading.changedHexagram.number}. ${reading.changedHexagram.name}\n`;
    text += `\n— Food4Thoth I Ching Oracle`;
    try { await Share.share({ message: text }); } catch {}
  };

  const handleOpenExport = () => {
    if (!reading) return;
    pendingExportRef.current = true;
    sendMsg({ type: "getDataURL" });
  };

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <BackgroundArt />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: botPad + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: C.accent }, T.pageTitle]}>Fractal Oracle</Text>
        <Text style={[styles.subtitle, { color: C.textMuted }, T.pageSubtitle]}>
          Draw on the canvas to generate your hexagram
        </Text>

        <AnimationToggle />

        {FRACTAL_GROUPS.map((group) => (
          <View key={group.label} style={styles.groupBlock}>
            <Text style={[styles.groupLabel, { color: C.textMuted }, T.sectionLabel]}>{group.label}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.typeScrollContent}
            >
              {group.types.map((type) => (
                <Pressable
                  key={type}
                  style={[
                    styles.typePill,
                    {
                      borderColor: fractalType === type ? C.accent : C.border,
                      backgroundColor: fractalType === type ? C.accent + "22" : C.surface,
                    },
                  ]}
                  onPress={() => handleFractalTypeChange(type)}
                >
                  <Text
                    style={[
                      styles.typePillText,
                      { color: fractalType === type ? C.accent : C.textMuted },
                      T.pill,
                    ]}
                  >
                    {FRACTAL_LABELS[type]}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        ))}

        <View style={[styles.canvasContainer, { borderColor: C.border, backgroundColor: isDark ? "#0D0D0D" : "#FAF6EC" }]}>
          <WebView
            ref={webviewRef}
            source={{ html: fractalHtml }}
            style={{ width: CANVAS_SIZE, height: CANVAS_SIZE, backgroundColor: "transparent" }}
            scrollEnabled={false}
            onMessage={handleWebViewMessage}
            originWhitelist={["*"]}
            javaScriptEnabled
          />
        </View>

        <View style={styles.canvasActions}>
          <Pressable
            style={[styles.actionBtn, { borderColor: C.border, backgroundColor: C.surface }]}
            onPress={handleClear}
          >
            <Feather name="trash-2" size={16} color={C.textMuted} />
            <Text style={[styles.actionBtnText, { color: C.textMuted }]}>Clear</Text>
          </Pressable>

          <Pressable
            style={[styles.actionBtnPrimary, { backgroundColor: C.accent }]}
            onPress={handleGetHexagram}
          >
            <Feather name="zap" size={16} color={C.background} />
            <Text style={[styles.actionBtnTextPrimary, { color: C.background }, T.primaryButton]}>
              Read Hexagram
            </Text>
          </Pressable>
        </View>

        {reading && (
          <View style={[styles.readingCard, { backgroundColor: C.surface, borderColor: C.border }]}>
            <View style={styles.readingHeader}>
              <Text style={[styles.readingNumber, { color: C.textMuted }, T.hexagramNumber]}>
                Hexagram {reading.primaryHexagram.number}
              </Text>
              <Text style={[styles.readingName, { color: C.accent }, T.hexagramName]}>
                {reading.primaryHexagram.name}
              </Text>
            </View>

            <View style={styles.readingCenter}>
              <HexagramDisplay
                lines={reading.primaryHexagram.lines}
                changedLines={reading.changedHexagram?.lines}
                size="lg"
              />
            </View>

            <Text style={[styles.readingDesc, { color: C.textSecondary }, T.description]}>
              {reading.primaryHexagram.description}
            </Text>

            {reading.primaryHexagram.judgement && (
              <View style={[styles.section, { borderTopColor: C.border }]}>
                <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>Judgement</Text>
                <Text style={[styles.classicText, { color: C.textSecondary }, T.oracleText]}>{reading.primaryHexagram.judgement}</Text>
              </View>
            )}

            {reading.primaryHexagram.image && (
              <View style={[styles.section, { borderTopColor: C.border }]}>
                <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>The Image</Text>
                <Text style={[styles.classicText, { color: C.textSecondary }, T.oracleText]}>{reading.primaryHexagram.image}</Text>
              </View>
            )}

            {reading.primaryHexagram.changingLines.length > 0 && (
              <View style={[styles.section, { borderTopColor: C.border }]}>
                <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>Changing Lines</Text>
                {reading.primaryHexagram.changingLines.map((cl) => (
                  <View key={cl.line} style={styles.clItem}>
                    <Text style={[styles.clNum, { color: C.accentLight }, T.changingLineLabel]}>Line {cl.line}:</Text>
                    <Text style={[styles.clText, { color: C.textSecondary }, T.changingLineMeaning]}>{cl.meaning}</Text>
                  </View>
                ))}
              </View>
            )}

            {reading.changedHexagram && (
              <View style={[styles.section, { borderTopColor: C.border }]}>
                <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>Transforms To</Text>
                <View style={styles.changedRow}>
                  <HexagramDisplay lines={reading.changedHexagram.lines} size="md" />
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={[styles.changedName, { color: C.text }, T.transformedName]}>
                      {reading.changedHexagram.number}. {reading.changedHexagram.name}
                    </Text>
                    <Text style={[styles.readingDesc, { color: C.textSecondary }, T.description]}>
                      {reading.changedHexagram.description}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            <View style={styles.actionRow}>
              <Pressable
                style={[
                  styles.saveBtn,
                  {
                    backgroundColor: saved ? C.success + "22" : C.accent,
                    borderColor: saved ? C.success : "transparent",
                    borderWidth: saved ? 1 : 0,
                  },
                ]}
                onPress={handleSave}
                disabled={saved}
              >
                <Feather name={saved ? "check" : "bookmark"} size={16} color={saved ? C.success : C.background} />
                <Text style={[styles.saveBtnText, { color: saved ? C.success : C.background }, T.saveButton]}>
                  {saved ? "Saved" : "Save Reading"}
                </Text>
              </Pressable>
              <Pressable style={[styles.iconBtn, { borderColor: C.border }]} onPress={handleShare}>
                <Feather name="share-2" size={16} color={C.accent} />
              </Pressable>
              <Pressable style={[styles.iconBtn, { borderColor: C.border }]} onPress={handleOpenExport}>
                <Feather name="download" size={16} color={C.accent} />
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      <OracleAnimation visible={isAnimating} animKey={animKey} onComplete={handleAnimationComplete} />

      {reading && exportVisible && (
        <ReadingExportModal
          reading={reading}
          visible={exportVisible}
          onClose={() => setExportVisible(false)}
          sourceImageUri={exportSourceUri}
          sourceLabel={`FRACTAL SOURCE · ${FRACTAL_LABELS[fractalType].toUpperCase()}`}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 16 },
  title: { fontSize: 30, fontWeight: "700", fontFamily: "Inter_700Bold", textAlign: "center", letterSpacing: -0.5 },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: -10 },
  groupBlock: { gap: 8 },
  groupLabel: { fontFamily: "Inter_600SemiBold", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, paddingHorizontal: 2 },
  typeScrollContent: { gap: 8, paddingHorizontal: 2 },
  typePill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  typePillText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  canvasContainer: {
    borderRadius: 16, borderWidth: 1, overflow: "hidden",
    alignSelf: "center", width: CANVAS_SIZE, height: CANVAS_SIZE,
  },
  canvasActions: { flexDirection: "row", gap: 10 },
  actionBtn: {
    flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 8, paddingVertical: 14, borderRadius: 14, borderWidth: 1,
  },
  actionBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  actionBtnPrimary: {
    flex: 2, flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 8, paddingVertical: 14, borderRadius: 14,
    shadowColor: "#C9A84C", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 8,
  },
  actionBtnTextPrimary: { fontFamily: "Inter_700Bold", fontSize: 15 },
  readingCard: { borderRadius: 20, borderWidth: 1, padding: 20, gap: 16 },
  readingHeader: { alignItems: "center", gap: 4 },
  readingNumber: { fontFamily: "Inter_400Regular", fontSize: 13, textTransform: "uppercase", letterSpacing: 1 },
  readingName: { fontFamily: "Inter_700Bold", fontSize: 28, letterSpacing: -0.5 },
  readingCenter: { alignItems: "center", paddingVertical: 8 },
  readingDesc: { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 24, textAlign: "center" },
  section: { borderTopWidth: 1, paddingTop: 16, gap: 8 },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 13, textTransform: "uppercase", letterSpacing: 0.8 },
  classicText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, fontStyle: "italic" },
  clItem: { gap: 2 },
  clNum: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  clText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20 },
  changedRow: { flexDirection: "row", gap: 16, alignItems: "flex-start" },
  changedName: { fontFamily: "Inter_700Bold", fontSize: 16 },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 4 },
  saveBtn: {
    flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 8, paddingVertical: 14, borderRadius: 12,
  },
  saveBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  iconBtn: { width: 48, height: 48, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
});
