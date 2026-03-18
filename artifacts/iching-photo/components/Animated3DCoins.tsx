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
  const bg = isDark ? "#0D0D0D" : "#FAF6EC";

  // Responsive breakpoints based on physical screen dimensions
  const isPhone   = screenW < 600 || (screenH > screenW * 1.2);
  const isTablet  = screenW >= 768;

  // Coin geometry — smaller on phones, larger on tablets
  const COIN_R    = isTablet ? 1.10 : isPhone ? 0.62 : 0.85;
  const COIN_T    = isTablet ? 0.13 : 0.09;

  // Horizontal spacing
  // For portrait phones: tight GAP + camera pulled back ensures all 3 fit
  const GAP       = isTablet ? 3.0  : isPhone ? 1.55 : 2.2;

  // Camera — pulled far back on phones + medium FOV = safe horizontal coverage
  const CAM_Y     = isTablet ? 5.5  : isPhone ? 2.8  : 4.5;
  const CAM_Z     = isTablet ? 10.5 : isPhone ? 8.5  : 9.0;
  const FOV       = isTablet ? 46   : isPhone ? 60   : 50;

  // Start height for falling animation
  const START_Y   = isTablet ? 5.5  : isPhone ? 4.2  : 5.0;

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"/>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
html,body{width:100%;height:100%;overflow:hidden;background:${bg};}
canvas{display:block;width:100%!important;height:100%!important;}
</style>
</head>
<body>
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
<script>
var W=window.innerWidth, H=window.innerHeight;
var COIN_R=${COIN_R}, COIN_T=${COIN_T}, GAP=${GAP};
var CAM_Y=${CAM_Y}, CAM_Z=${CAM_Z}, FOV=${FOV}, START_Y=${START_Y};

// Renderer — bright, HDR-ready output
var renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
renderer.setSize(W,H);
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=2.4;
renderer.outputColorSpace=THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

var scene=new THREE.Scene();
scene.background=new THREE.Color('${bg}');

var camera=new THREE.PerspectiveCamera(FOV,W/H,0.1,100);
camera.position.set(0,CAM_Y,CAM_Z);
camera.lookAt(0,0,0);

// ─── Lighting — very bright, multi-angle ──────────────────────────────────
// Strong ambient fills all surfaces uniformly
var amb=new THREE.AmbientLight(0xFFFFF0, 3.2);
scene.add(amb);

// Key light — upper front, warm gold
var key=new THREE.DirectionalLight(0xFFE080, 5.0);
key.position.set(2,8,6);
scene.add(key);

// Fill light — upper left, cool gold shimmer
var fill=new THREE.PointLight(0xFFD700, 9.0, 35);
fill.position.set(-6,7,5);
scene.add(fill);

// Rim light — behind/below for edge glow
var rim=new THREE.PointLight(0xFFC040, 4.5, 28);
rim.position.set(0,-3,-6);
scene.add(rim);

// Top-down overhead light — eliminates dark tops
var top=new THREE.DirectionalLight(0xFFFFCC, 3.5);
top.position.set(0,10,0);
scene.add(top);

// ─── Materials — vivid gold with emissive self-glow ───────────────────────
var goldFace=new THREE.MeshStandardMaterial({
  color:0xFFD700,
  metalness:0.72,
  roughness:0.08,
  emissive:new THREE.Color(0xD4900A),
  emissiveIntensity:0.45
});
var goldEdge=new THREE.MeshStandardMaterial({
  color:0xFFBB00,
  metalness:0.80,
  roughness:0.12,
  emissive:new THREE.Color(0xAA7000),
  emissiveIntensity:0.30
});

// ─── Coins ────────────────────────────────────────────────────────────────
var POSITIONS=[-GAP, 0, GAP];
var coins=POSITIONS.map(function(x,i){
  var geo=new THREE.CylinderGeometry(COIN_R,COIN_R,COIN_T,56);
  var mesh=new THREE.Mesh(geo,[goldFace,goldEdge,goldFace]);
  mesh.position.set(x, START_Y+i*0.4, 0);
  mesh.rotation.x=Math.PI/2;
  scene.add(mesh);

  // Inner engraved ring — darker inset circle on each face
  var ringGeo=new THREE.TorusGeometry(COIN_R*0.62, COIN_R*0.06, 8, 40);
  var ringMat=new THREE.MeshStandardMaterial({
    color:0x8B6000,
    metalness:0.9,
    roughness:0.2,
    emissive:new THREE.Color(0x3A2800),
    emissiveIntensity:0.15
  });
  var ring=new THREE.Mesh(ringGeo,ringMat);
  ring.position.set(0,0,COIN_T*0.5+0.002);
  mesh.add(ring);
  var ring2=ring.clone();
  ring2.position.set(0,0,-(COIN_T*0.5+0.002));
  mesh.add(ring2);

  return mesh;
});

// ─── Per-coin physics state ───────────────────────────────────────────────
var states=coins.map(function(_,i){
  return {
    phase:'fly',
    spinZ: 10+i*3.5,
    spinX: 8+i*2,
    yVel: 0,
    delay: i*0.16,
    elapsed: 0,
    finalRot: Math.random()<0.5 ? 0 : Math.PI
  };
});

var allDone=false;
var clock=new THREE.Clock();

function animate(){
  requestAnimationFrame(animate);
  var dt=Math.min(clock.getDelta(),0.05);

  var doneCount=0;
  states.forEach(function(s,i){
    var coin=coins[i];
    s.elapsed+=dt;
    if(s.elapsed<s.delay){ return; }
    var t=s.elapsed-s.delay;

    if(s.phase==='fly'){
      s.yVel+=9.8*dt;  // gravity pulls down
      coin.position.y-=s.yVel*dt;
      coin.rotation.z+=s.spinZ*dt;
      coin.rotation.x+=s.spinX*dt;

      if(coin.position.y<=0){
        coin.position.y=0;
        s.phase='land';
        s.spinZ*=0.22;
        s.spinX*=0.15;
        // Bounce upward briefly
        s.yVel=-s.yVel*0.28;
      }
    } else if(s.phase==='land'){
      s.yVel+=9.8*dt;
      coin.position.y-=s.yVel*dt;
      if(coin.position.y<=0){
        coin.position.y=0;
        s.yVel=0;
      }
      s.spinZ=Math.max(0,s.spinZ-dt*14);
      s.spinX=Math.max(0,s.spinX-dt*20);
      coin.rotation.z+=s.spinZ*dt;
      coin.rotation.x+=s.spinX*dt;

      // Settle rotation to final (heads/tails)
      var diff=s.finalRot-(coin.rotation.z%(Math.PI*2));
      coin.rotation.z+=diff*dt*6;

      if(s.spinZ<0.04 && s.spinX<0.04 && coin.position.y<=0.001){
        coin.rotation.z=s.finalRot;
        coin.rotation.x=Math.PI/2;
        coin.position.y=0;
        s.phase='done';
      }
    } else {
      doneCount++;
    }
  });

  if(doneCount===coins.length && !allDone){
    allDone=true;
    setTimeout(function(){
      try{ window.ReactNativeWebView.postMessage(JSON.stringify({type:'complete'})); }catch(e){}
    }, 900);
  }

  renderer.render(scene,camera);
}
animate();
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

  const { width: screenW, height: screenH } = Dimensions.get("screen");

  useEffect(() => {
    if (!visible) {
      isActiveRef.current = false;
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
    return () => {
      isActiveRef.current = false;
    };
  }, [visible, animKey]);

  const handleMessage = (e: any) => {
    try {
      const msg = JSON.parse(e.nativeEvent.data);
      if (msg.type === "complete" && isActiveRef.current) {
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
        allowsInlineMediaPlayback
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
