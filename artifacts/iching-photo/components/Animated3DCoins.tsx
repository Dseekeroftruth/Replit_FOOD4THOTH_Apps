import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, useColorScheme } from "react-native";
import { WebView } from "react-native-webview";
import Colors from "@/constants/colors";

interface Animated3DCoinsProps {
  visible: boolean;
  animKey: number;
  onComplete?: () => void;
}

function buildCoinHtml(isDark: boolean, screenW: number, screenH: number): string {
  const bg      = isDark ? "#0D0D0D" : "#FAF6EC";
  const isPhone  = screenW < 600;
  const isTablet = screenW >= 768;

  // Pixel radii and spacing scaled to device
  const R   = isTablet ? 80 : isPhone ? 52 : 65;
  const GAP = isTablet ? R * 3.0 : isPhone ? R * 2.5 : R * 2.8;

  // Landing strip — vertically centered-ish
  const LAND_Y = isTablet ? 0.50 : 0.48;

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
html,body{width:100%;height:100%;background:${bg};overflow:hidden;}
canvas{display:block;}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
(function(){
var W=window.innerWidth, H=window.innerHeight;
var canvas=document.getElementById('c');
canvas.width=W; canvas.height=H;
var ctx=canvas.getContext('2d');

var BG='${bg}';
var IS_DARK=${isDark ? "true" : "false"};
var R=${R}, GAP=${GAP};
var LAND_Y=H*${LAND_Y};

/* ── Coin definitions ─────────────────────────────── */
var coins=[
  {cx:W/2-GAP, cy:-R*3, vy:0, rot:0.0, spin:16, delay:0.00, landY:LAND_Y, finalRot:Math.random()<0.5?0:Math.PI, phase:'fly', done:false},
  {cx:W/2,     cy:-R*3, vy:0, rot:1.2, spin:19, delay:0.14, landY:LAND_Y, finalRot:Math.random()<0.5?0:Math.PI, phase:'fly', done:false},
  {cx:W/2+GAP, cy:-R*3, vy:0, rot:2.4, spin:14, delay:0.28, landY:LAND_Y, finalRot:Math.random()<0.5?0:Math.PI, phase:'fly', done:false}
];

/* ── Draw one coin ────────────────────────────────── */
function drawCoin(coin){
  var cx=coin.cx, cy=coin.cy, r=R;
  var cosA=Math.cos(coin.rot);
  var ry=Math.max(Math.abs(cosA)*r, 1);
  var isTails=cosA<0;

  /* Coin ground-shadow */
  if(coin.cy>=LAND_Y-r*4){
    var shadowAlpha=Math.max(0, 1-(LAND_Y-coin.cy+r*4)/(r*4))*0.4;
    ctx.save();
    ctx.globalAlpha=shadowAlpha;
    ctx.beginPath();
    ctx.ellipse(cx, LAND_Y+r*0.25, r*0.9, r*0.18, 0,0,Math.PI*2);
    ctx.fillStyle='rgba(0,0,0,0.5)';
    ctx.fill();
    ctx.restore();
  }

  /* Face gradient */
  var grd=ctx.createRadialGradient(cx-r*0.28,cy-ry*0.3,0,cx,cy,r);
  if(!isTails){
    grd.addColorStop(0,'#FFF8C0');
    grd.addColorStop(0.25,'#FFD700');
    grd.addColorStop(0.65,'#C8A000');
    grd.addColorStop(1,'#7A5200');
  } else {
    grd.addColorStop(0,'#FFE880');
    grd.addColorStop(0.25,'#F0C400');
    grd.addColorStop(0.65,'#B08800');
    grd.addColorStop(1,'#5A3C00');
  }
  ctx.save();
  ctx.shadowColor='rgba(0,0,0,0.55)';
  ctx.shadowBlur=18;
  ctx.shadowOffsetY=4;
  ctx.beginPath();
  ctx.ellipse(cx,cy,r,ry,0,0,Math.PI*2);
  ctx.fillStyle=grd;
  ctx.fill();
  ctx.restore();

  /* Rim stroke */
  ctx.beginPath();
  ctx.ellipse(cx,cy,r,ry,0,0,Math.PI*2);
  ctx.strokeStyle=isTails?'#7A5200':'#A07800';
  ctx.lineWidth=2.5;
  ctx.stroke();

  /* Inner engraved ring */
  if(ry>r*0.12){
    ctx.beginPath();
    ctx.ellipse(cx,cy,r*0.7,ry*0.7,0,0,Math.PI*2);
    ctx.strokeStyle='rgba(100,65,0,0.45)';
    ctx.lineWidth=1.5;
    ctx.stroke();
  }

  /* I Ching symbol on face */
  if(ry>r*0.22){
    var lw=Math.max(ry*0.22,2);
    var segLen=r*0.42;
    ctx.save();
    ctx.globalAlpha=0.65;
    ctx.strokeStyle=isTails?'rgba(70,40,0,0.9)':'rgba(100,60,0,0.9)';
    ctx.lineWidth=lw;
    ctx.lineCap='round';
    if(!isTails){
      /* Yang — solid bar */
      ctx.beginPath();
      ctx.moveTo(cx-segLen, cy);
      ctx.lineTo(cx+segLen, cy);
      ctx.stroke();
    } else {
      /* Yin — broken bar */
      ctx.beginPath();
      ctx.moveTo(cx-segLen, cy);
      ctx.lineTo(cx-r*0.1,  cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx+r*0.1, cy);
      ctx.lineTo(cx+segLen, cy);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* Highlight arc */
  if(ry>r*0.15){
    ctx.save();
    ctx.globalAlpha=0.45;
    var hlGrd=ctx.createRadialGradient(cx-r*0.22,cy-ry*0.38,0,cx,cy,r*0.9);
    hlGrd.addColorStop(0,'rgba(255,255,255,0.95)');
    hlGrd.addColorStop(0.45,'rgba(255,255,255,0.25)');
    hlGrd.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=hlGrd;
    ctx.beginPath();
    ctx.ellipse(cx,cy-ry*0.14,r*0.72,ry*0.42,0,Math.PI,0);
    ctx.fill();
    ctx.restore();
  }
}

/* ── Animation loop ───────────────────────────────── */
var lastT=null, allDone=false, completeSent=false;
var elapsed=[0,0,0];

function loop(now){
  if(lastT===null) lastT=now;
  var dt=Math.min((now-lastT)/1000,0.05);
  lastT=now;

  ctx.clearRect(0,0,W,H);
  ctx.fillStyle=BG;
  ctx.fillRect(0,0,W,H);

  var doneCount=0;
  coins.forEach(function(c,i){
    elapsed[i]+=dt;
    if(elapsed[i]<c.delay){ return; }

    if(c.phase==='fly'){
      c.vy+=900*dt;
      c.cy+=c.vy*dt;
      c.rot+=c.spin*dt;
      if(c.cy>=c.landY){
        c.cy=c.landY;
        c.vy=-c.vy*0.32;
        c.spin*=0.28;
        c.phase='land';
      }
    } else if(c.phase==='land'){
      c.vy+=900*dt;
      c.cy+=c.vy*dt;
      if(c.cy>=c.landY){ c.cy=c.landY; c.vy=0; }
      c.spin=Math.max(0,c.spin-dt*22);
      c.rot+=c.spin*dt;
      /* ease to final face */
      if(c.spin<4){
        var target=c.finalRot;
        var norm=(c.rot%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
        var targetNorm=(target%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
        var diff=targetNorm-norm;
        if(diff>Math.PI) diff-=Math.PI*2;
        if(diff<-Math.PI) diff+=Math.PI*2;
        c.rot+=diff*dt*7;
      }
      if(c.spin<0.08 && c.cy>=c.landY-0.5){
        c.rot=c.finalRot; c.cy=c.landY; c.phase='done';
      }
    } else {
      doneCount++;
    }
    drawCoin(c);
  });

  if(doneCount===3 && !completeSent){
    completeSent=true;
    setTimeout(function(){
      try{ window.ReactNativeWebView.postMessage(JSON.stringify({type:'complete'})); }catch(e){}
    }, 950);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();
</script>
</body>
</html>`;
}

export function Animated3DCoins({ visible, animKey, onComplete }: Animated3DCoinsProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const isDark = (scheme ?? "dark") === "dark";
  const containerOpacity = useRef(new Animated.Value(0)).current;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const isActiveRef = useRef(false);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { width: screenW, height: screenH } = Dimensions.get("screen");

  useEffect(() => {
    if (!visible) {
      isActiveRef.current = false;
      if (fallbackTimer.current) {
        clearTimeout(fallbackTimer.current);
        fallbackTimer.current = null;
      }
      containerOpacity.setValue(0);
      return;
    }

    isActiveRef.current = true;
    containerOpacity.setValue(0);
    Animated.timing(containerOpacity, {
      toValue: 1,
      duration: 180,
      useNativeDriver: true,
    }).start();

    // Safety fallback — if WebView never posts complete, fire after 6s
    fallbackTimer.current = setTimeout(() => {
      if (isActiveRef.current) {
        Animated.timing(containerOpacity, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }).start(() => {
          if (isActiveRef.current) onCompleteRef.current?.();
        });
      }
    }, 6000);

    return () => {
      isActiveRef.current = false;
      if (fallbackTimer.current) {
        clearTimeout(fallbackTimer.current);
        fallbackTimer.current = null;
      }
    };
  }, [visible, animKey]);

  const handleMessage = (e: any) => {
    try {
      const msg = JSON.parse(e.nativeEvent.data);
      if (msg.type === "complete" && isActiveRef.current) {
        if (fallbackTimer.current) {
          clearTimeout(fallbackTimer.current);
          fallbackTimer.current = null;
        }
        Animated.timing(containerOpacity, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }).start(() => {
          if (isActiveRef.current) onCompleteRef.current?.();
        });
      }
    } catch {}
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: containerOpacity, backgroundColor: C.background },
      ]}
      pointerEvents="none"
    >
      <WebView
        key={animKey}
        source={{ html: buildCoinHtml(isDark, screenW, screenH) }}
        style={styles.webview}
        scrollEnabled={false}
        bounces={false}
        onMessage={handleMessage}
        javaScriptEnabled
        originWhitelist={["*"]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
  },
});
