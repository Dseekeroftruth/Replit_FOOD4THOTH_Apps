import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, useColorScheme } from "react-native";
import { WebView } from "react-native-webview";
import Colors from "@/constants/colors";

interface Animated3DCoinsProps {
  visible: boolean;
  animKey: number;
  onComplete?: () => void;
}

function buildCoinHtml(isDark: boolean): string {
  const bg = isDark ? "#0D0D0D" : "#FAF6EC";
  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { background:${bg}; width:100vw; height:100vh; overflow:hidden; }
canvas { display:block; }
</style>
</head>
<body>
<canvas id="c"></canvas>
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
<script>
const W = window.innerWidth, H = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(W, H);
renderer.setPixelRatio(window.devicePixelRatio || 1);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, W/H, 0.1, 100);
camera.position.set(0, 5, 9);
camera.lookAt(0, 0, 0);

// Lighting
const ambient = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambient);
const point1 = new THREE.PointLight(0xffd700, 2.5, 20);
point1.position.set(3, 6, 4);
scene.add(point1);
const point2 = new THREE.PointLight(0xc9a84c, 1.5, 20);
point2.position.set(-3, 4, -2);
scene.add(point2);

// Materials
const goldMat = new THREE.MeshStandardMaterial({
  color: 0xC9A84C,
  metalness: 0.9,
  roughness: 0.25,
  envMapIntensity: 1.0
});
const edgeMat = new THREE.MeshStandardMaterial({
  color: 0xA07830,
  metalness: 0.95,
  roughness: 0.3
});

const COIN_RADIUS = 0.9;
const COIN_THICKNESS = 0.12;
const POSITIONS = [-2.5, 0, 2.5];

const coins = POSITIONS.map((x, i) => {
  const geo = new THREE.CylinderGeometry(COIN_RADIUS, COIN_RADIUS, COIN_THICKNESS, 48);
  const coin = new THREE.Mesh(geo, [goldMat, edgeMat, goldMat]);
  coin.position.set(x, 3 + i * 0.5, 0);
  coin.rotation.x = Math.PI / 2;
  scene.add(coin);
  return coin;
});

// State per coin
const states = coins.map((_, i) => ({
  phase: 'flying',       // flying -> landing -> done
  spinSpeed: 12 + i * 4,
  yVel: 0,
  yStart: coins[i].position.y,
  gravity: -9.8,
  t: i * 0.18,
  bounced: false,
  finalRot: Math.random() < 0.5 ? 0 : Math.PI
}));

let allDone = false;
let completionTimer = null;
let clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);

  let doneCount = 0;

  states.forEach((s, i) => {
    const coin = coins[i];

    if (s.phase === 'flying') {
      s.t += delta;
      s.yVel -= s.gravity * -1 * delta;
      coin.position.y += s.yVel * delta;
      coin.rotation.z += s.spinSpeed * delta;

      if (coin.position.y <= 0) {
        coin.position.y = 0;
        s.phase = 'landing';
        s.spinSpeed *= 0.25;
      }
    } else if (s.phase === 'landing') {
      s.spinSpeed = Math.max(0, s.spinSpeed - delta * 18);
      coin.rotation.z += s.spinSpeed * delta;

      const diff = s.finalRot - (coin.rotation.z % Math.PI);
      coin.rotation.z += diff * delta * 8;

      if (s.spinSpeed < 0.05) {
        coin.rotation.z = s.finalRot;
        s.phase = 'done';
      }
    } else {
      doneCount++;
    }
  });

  if (doneCount === coins.length && !allDone) {
    allDone = true;
    completionTimer = setTimeout(() => {
      try {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'complete' }));
      } catch(e) {}
    }, 800);
  }

  renderer.render(scene, camera);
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
      duration: 200,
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
        source={{ html: buildCoinHtml(isDark) }}
        style={styles.webview}
        scrollEnabled={false}
        bounces={false}
        onMessage={handleMessage}
        javaScriptEnabled
        originWhitelist={["*"]}
        pointerEvents="none"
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
