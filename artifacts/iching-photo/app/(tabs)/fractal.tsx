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
import { OracleAnimation } from "@/components/OracleAnimation";
import { AnimationToggle } from "@/components/AnimationToggle";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { useIChing, LineValue } from "@/context/IChingContext";

const { width: SCREEN_W } = Dimensions.get("window");
const CANVAS_SIZE = Math.min(SCREEN_W - 40, 380);

type FractalType =
  | "flow"
  | "spiral"
  | "tree"
  | "julia"
  | "labyrinth"
  | "mandelbrot"
  | "fern";

const FRACTAL_LABELS: Record<FractalType, string> = {
  flow: "Flow Field",
  spiral: "Spiral",
  tree: "Tree",
  julia: "Julia Set",
  labyrinth: "Labyrinth",
  mandelbrot: "Mandelbrot",
  fern: "Barnsley Fern",
};

function buildFractalHtml(isDark: boolean): string {
  const bg = isDark ? "#0D0D0D" : "#FAF6EC";
  const textColor = isDark ? "#F5EDD8" : "#0D0D0D";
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
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const SIZE = Math.min(window.innerWidth, window.innerHeight);
canvas.width = SIZE; canvas.height = SIZE;
ctx.fillStyle = '${bg}';
ctx.fillRect(0, 0, SIZE, SIZE);

let fractalType = 'flow';
let lastX = SIZE/2, lastY = SIZE/2, lastPressure = 1.0;
let isDrawing = false;
const N_POINTS = 60000;

function hslToRgb(h,s,l){
  h=(h%360)/360; let r,g,b;
  if(s===0){r=g=b=l;}else{
    const q=l<0.5?l*(1+s):l+s-l*s;const p=2*l-q;
    const hue2=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};
    r=hue2(p,q,h+1/3);g=hue2(p,q,h);b=hue2(p,q,h-1/3);
  }
  return {r:Math.round(r*255),g:Math.round(g*255),b:Math.round(b*255)};
}

function drawFlow(){
  for(let i=0;i<4000;i++){
    let rx=Math.random()*SIZE,ry=Math.random()*SIZE;
    let angle=Math.sin((rx+lastX)*0.01)+Math.cos((ry+lastY)*0.01);
    angle*=0.5+lastPressure;
    const segLen=12;
    let x2=rx+segLen*Math.cos(angle),y2=ry+segLen*Math.sin(angle);
    let hue=((rx+ry)*0.2+angle*50)%360;
    ctx.strokeStyle='hsl('+hue+',100%,50%)';
    ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(x2,y2);ctx.stroke();
  }
}

function drawSpiral(){
  const cx=lastX,cy=lastY;
  const swirlFactor=0.08;
  let angleIncrement=swirlFactor+0.06*lastPressure;
  let radiusIncrement=0.05+0.06*lastPressure;
  let angle=0,radius=0;
  for(let i=0;i<N_POINTS;i++){
    let x=cx+radius*Math.cos(angle),y=cy+radius*Math.sin(angle);
    const hue=(i*0.5)%360;
    ctx.fillStyle='hsl('+hue+',100%,50%)';
    ctx.fillRect(x,y,1.5,1.5);
    const sign=Math.random()<0.5?-1:1;
    ctx.fillRect(x+sign*0.03*radius*Math.cos(angle*2),y+sign*0.03*radius*Math.sin(angle*2),1.5,1.5);
    angle+=angleIncrement;radius+=radiusIncrement;
  }
}

function drawTree(){
  const startX=lastX,startY=lastY;
  const depth=10;
  const trunkLen=(50+Math.random()*40)*lastPressure;
  function branch(x1,y1,len,angleDeg,d,aVar,bFactor){
    if(d<=0)return;
    const rad=Math.PI/180*angleDeg;
    const x2=x1+len*Math.cos(rad),y2=y1+len*Math.sin(rad);
    ctx.strokeStyle='hsl('+(d*40)%360+',100%,60%)';
    ctx.lineWidth=Math.max(1,d*0.5);
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    const newLen=len*bFactor;
    const off=Math.random()*aVar;
    branch(x2,y2,newLen,angleDeg-off,d-1,aVar,bFactor);
    branch(x2,y2,newLen,angleDeg+off,d-1,aVar,bFactor);
    if(Math.random()>0.5)branch(x2,y2,newLen*0.8,angleDeg,d-1,aVar,bFactor);
  }
  branch(startX,startY,trunkLen,-90,depth,20+15*lastPressure,0.7+0.2*(lastPressure-1));
}

function drawJulia(){
  const maxIter=80;
  const zoom=1.5+lastPressure;
  const cr=-0.7+lastX/SIZE*0.4;
  const ci=0.27+lastY/SIZE*0.2;
  const W=canvas.width,H=canvas.height;
  let imgData=ctx.createImageData(W,H);
  let d=imgData.data,idx=0;
  for(let py=0;py<H;py++){
    for(let px=0;px<W;px++){
      let zx=(px-W/2)/(0.5*zoom*W),zy=(py-H/2)/(0.5*zoom*H);
      let iter=0;
      while(iter<maxIter&&zx*zx+zy*zy<4){
        let xt=zx*zx-zy*zy+cr;zy=2*zx*zy+ci;zx=xt;iter++;
      }
      const hue=(iter*15)%360;
      const col=hslToRgb(hue,1,iter<maxIter?0.5:0);
      d[idx++]=col.r;d[idx++]=col.g;d[idx++]=col.b;d[idx++]=255;
    }
  }
  ctx.putImageData(imgData,0,0);
}

function drawLabyrinth(){
  const cx=Math.floor(lastX),cy=Math.floor(lastY);
  let step=5,dir=0,x=cx,y=cy,hue=Math.random()*360;
  ctx.lineWidth=1.5;
  for(let i=0;i<600;i++){
    hue+=3;ctx.strokeStyle='hsl('+(hue%360)+',100%,50%)';
    let nx=x,ny=y;
    if(dir===0)nx=x+step;else if(dir===1)ny=y+step;
    else if(dir===2)nx=x-step;else ny=y-step;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);ctx.stroke();
    x=nx;y=ny;if(i%2===0)step+=5;dir=(dir+1)%4;
  }
}

function drawMandelbrot(){
  const W=canvas.width,H=canvas.height;
  const maxIter=200;
  const zoom=2+Math.random()*2;
  const offX=Math.random()*1-1,offY=Math.random()*1-1;
  let imgData=ctx.createImageData(W,H);
  let d=imgData.data,idx=0;
  ctx.fillStyle='rgba(0,0,0,0.1)';ctx.fillRect(0,0,W,H);
  for(let py=0;py<H;py++){
    const cy2=(py-H/2)/(0.5*zoom*H)+offY;
    for(let px=0;px<W;px++){
      const cx2=(px-W/2)/(0.5*zoom*W)+offX;
      let zx=0,zy=0,iter=0;
      while(iter<maxIter){
        let xt=zx*zx-zy*zy+cx2;zy=2*zx*zy+cy2;zx=xt;
        if(zx*zx+zy*zy>4){break;}iter++;
      }
      const hue=(iter*100)%360;
      const col=hslToRgb(hue,1,0.5);
      d[idx++]=col.r;d[idx++]=col.g;d[idx++]=col.b;d[idx++]=255;
    }
  }
  ctx.putImageData(imgData,0,0);
}

function drawFern(){
  ctx.fillStyle='rgba(0,0,0,0.08)';ctx.fillRect(0,0,SIZE,SIZE);
  const cx=SIZE/2,cy=SIZE/2;
  const rotAngle=((lastX/SIZE)*Math.PI*2)+((lastY/SIZE)*Math.PI*2);
  const cosA=Math.cos(rotAngle),sinA=Math.sin(rotAngle);
  const scale=(SIZE/11)*(0.7+lastPressure*0.5);
  let x=0,y=0;
  for(let i=0;i<N_POINTS;i++){
    const r=Math.random();let nx,ny;
    if(r<0.01){nx=0;ny=0.16*y;}
    else if(r<0.86){nx=0.85*x+0.04*y;ny=-0.04*x+0.85*y+1.6;}
    else if(r<0.93){nx=0.2*x-0.26*y;ny=0.23*x+0.22*y+1.6;}
    else{nx=-0.15*x+0.28*y;ny=0.26*x+0.24*y+0.44;}
    x=nx;y=ny;
    const fx=x*scale,fy=-(y-5)*scale;
    const rx=fx*cosA-fy*sinA+cx;
    const ry=fx*sinA+fy*cosA+cy;
    const hue=((i*0.018)+rotAngle*(180/Math.PI)*0.5)%360;
    const sat=75+Math.sin(i*0.001)*25;
    const light=45+Math.sin(i*0.0013)*15;
    ctx.fillStyle='hsl('+hue+','+sat+'%,'+light+'%)';
    ctx.fillRect(Math.floor(rx),Math.floor(ry),1.5,1.5);
  }
}

function draw(){
  switch(fractalType){
    case 'flow':drawFlow();break;
    case 'spiral':drawSpiral();break;
    case 'tree':drawTree();break;
    case 'julia':drawJulia();break;
    case 'labyrinth':drawLabyrinth();break;
    case 'mandelbrot':drawMandelbrot();break;
    case 'fern':drawFern();break;
  }
}

function getPixelData(){
  const imgData=ctx.getImageData(0,0,canvas.width,canvas.height);
  const d=imgData.data;
  let total=0;
  for(let i=0;i<d.length;i+=4){total+=d[i]+d[i+1]+d[i+2];}
  window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'pixels',total}));
}

function clearCanvas(){
  ctx.fillStyle='${bg}';
  ctx.fillRect(0,0,SIZE,SIZE);
  window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'cleared'}));
}

function getCanvasDataURL(){
  const url=canvas.toDataURL('image/png');
  window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'dataurl',url}));
}

canvas.addEventListener('touchstart',(e)=>{
  e.preventDefault();isDrawing=true;
  const t=e.touches[0];
  const r=canvas.getBoundingClientRect();
  const tOff=(Date.now()%1000)/1000;
  lastX=t.clientX-r.left+tOff;lastY=t.clientY-r.top+tOff;
  lastPressure=t.force>0?t.force:1.0;
  draw();
},{passive:false});

canvas.addEventListener('touchmove',(e)=>{
  if(!isDrawing)return;
  e.preventDefault();
  const t=e.touches[0];
  const r=canvas.getBoundingClientRect();
  const tOff=(Date.now()%1000)/1000;
  lastX=t.clientX-r.left+tOff;lastY=t.clientY-r.top+tOff;
  lastPressure=t.force>0?t.force:1.0;
  draw();
},{passive:false});

canvas.addEventListener('mousedown',(e)=>{
  isDrawing=true;
  const r=canvas.getBoundingClientRect();
  const tOff=(Date.now()%1000)/1000;
  lastX=e.clientX-r.left+tOff;lastY=e.clientY-r.top+tOff;
  draw();
});
canvas.addEventListener('mousemove',(e)=>{
  if(!isDrawing)return;
  const r=canvas.getBoundingClientRect();
  const tOff=(Date.now()%1000)/1000;
  lastX=e.clientX-r.left+tOff;lastY=e.clientY-r.top+tOff;
  draw();
});
document.addEventListener('mouseup',()=>isDrawing=false);
document.addEventListener('touchend',()=>isDrawing=false);

window.addEventListener('message',(e)=>{
  try{
    const msg=JSON.parse(e.data);
    if(msg.type==='setFractal')fractalType=msg.fractalType;
    if(msg.type==='clear')clearCanvas();
    if(msg.type==='getDataURL')getCanvasDataURL();
    if(msg.type==='getPixels')getPixelData();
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

  const webviewRef = useRef<any>(null);
  const pendingReading = useRef<ReturnType<typeof buildReading> | null>(null);
  const animationsEnabledRef = useRef(animationsEnabled);
  animationsEnabledRef.current = animationsEnabled;

  const [fractalType, setFractalType] = useState<FractalType>("flow");
  const [reading, setReading] = useState<ReturnType<typeof buildReading> | null>(null);
  const [saved, setSaved] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animKey, setAnimKey] = useState(0);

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

  const fractalTypes = Object.keys(FRACTAL_LABELS) as FractalType[];

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topPad + 16, paddingBottom: botPad + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: C.accent }]}>Fractal Oracle</Text>
      <Text style={[styles.subtitle, { color: C.textMuted }]}>
        Draw on the canvas to generate your hexagram
      </Text>

      <AnimationToggle />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.typeScrollContent}
      >
        {fractalTypes.map((type) => (
          <Pressable
            key={type}
            style={[
              styles.typePill,
              {
                borderColor: fractalType === type ? C.accent : C.border,
                backgroundColor:
                  fractalType === type ? C.accent + "22" : C.surface,
              },
            ]}
            onPress={() => handleFractalTypeChange(type)}
          >
            <Text
              style={[
                styles.typePillText,
                { color: fractalType === type ? C.accent : C.textMuted },
              ]}
            >
              {FRACTAL_LABELS[type]}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View
        style={[
          styles.canvasContainer,
          { borderColor: C.border, backgroundColor: isDark ? "#0D0D0D" : "#FAF6EC" },
        ]}
      >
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
          <Text style={[styles.actionBtnTextPrimary, { color: C.background }]}>
            Read Hexagram
          </Text>
        </Pressable>
      </View>

      {reading && (
        <View
          style={[
            styles.readingCard,
            { backgroundColor: C.surface, borderColor: C.border },
          ]}
        >
          <View style={styles.readingHeader}>
            <Text style={[styles.readingNumber, { color: C.textMuted }]}>
              Hexagram {reading.primaryHexagram.number}
            </Text>
            <Text style={[styles.readingName, { color: C.accent }]}>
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

          <Text style={[styles.readingDesc, { color: C.textSecondary }]}>
            {reading.primaryHexagram.description}
          </Text>

          {reading.primaryHexagram.judgement && (
            <View style={[styles.section, { borderTopColor: C.border }]}>
              <Text style={[styles.sectionTitle, { color: C.accent }]}>Judgement</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }]}>{reading.primaryHexagram.judgement}</Text>
            </View>
          )}

          {reading.primaryHexagram.image && (
            <View style={[styles.section, { borderTopColor: C.border }]}>
              <Text style={[styles.sectionTitle, { color: C.accent }]}>The Image</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }]}>{reading.primaryHexagram.image}</Text>
            </View>
          )}

          {reading.primaryHexagram.changingLines.length > 0 && (
            <View style={[styles.section, { borderTopColor: C.border }]}>
              <Text style={[styles.sectionTitle, { color: C.accent }]}>
                Changing Lines
              </Text>
              {reading.primaryHexagram.changingLines.map((cl) => (
                <View key={cl.line} style={styles.clItem}>
                  <Text style={[styles.clNum, { color: C.accentLight }]}>
                    Line {cl.line}:
                  </Text>
                  <Text style={[styles.clText, { color: C.textSecondary }]}>
                    {cl.meaning}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {reading.changedHexagram && (
            <View style={[styles.section, { borderTopColor: C.border }]}>
              <Text style={[styles.sectionTitle, { color: C.accent }]}>
                Transforms To
              </Text>
              <View style={styles.changedRow}>
                <HexagramDisplay lines={reading.changedHexagram.lines} size="md" />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[styles.changedName, { color: C.text }]}>
                    {reading.changedHexagram.number}. {reading.changedHexagram.name}
                  </Text>
                  <Text style={[styles.readingDesc, { color: C.textSecondary }]}>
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
              <Feather
                name={saved ? "check" : "bookmark"}
                size={16}
                color={saved ? C.success : C.background}
              />
              <Text
                style={[
                  styles.saveBtnText,
                  { color: saved ? C.success : C.background },
                ]}
              >
                {saved ? "Saved" : "Save Reading"}
              </Text>
            </Pressable>
            <Pressable style={[styles.shareBtn, { borderColor: C.border }]} onPress={handleShare}>
              <Feather name="share-2" size={16} color={C.accent} />
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>

    <OracleAnimation
      visible={isAnimating}
      animKey={animKey}
      onComplete={handleAnimationComplete}
    />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 18 },
  title: {
    fontSize: 30,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginTop: -10,
  },
  typeScrollContent: {
    gap: 8,
    paddingHorizontal: 2,
  },
  typePill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  typePillText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  canvasContainer: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    alignSelf: "center",
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
  },
  canvasActions: {
    flexDirection: "row",
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  actionBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  actionBtnPrimary: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: "#C9A84C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  actionBtnTextPrimary: { fontFamily: "Inter_700Bold", fontSize: 15 },
  readingCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 16,
  },
  readingHeader: { alignItems: "center", gap: 4 },
  readingNumber: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  readingName: {
    fontFamily: "Inter_700Bold",
    fontSize: 26,
    letterSpacing: -0.5,
  },
  readingCenter: { alignItems: "center", paddingVertical: 8 },
  readingDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    lineHeight: 24,
    textAlign: "center",
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 16,
    gap: 10,
  },
  sectionTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  clItem: { gap: 2 },
  clNum: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  clText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20 },
  changedRow: { flexDirection: "row", gap: 16, alignItems: "flex-start" },
  changedName: { fontFamily: "Inter_700Bold", fontSize: 16 },
  classicText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, fontStyle: "italic" },
  shareBtn: { width: 48, height: 48, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  actionRow: { flexDirection: "row", gap: 10 },
  saveBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  saveBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
});
