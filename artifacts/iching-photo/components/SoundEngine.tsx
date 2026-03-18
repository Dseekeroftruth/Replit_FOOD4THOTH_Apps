import React, { useEffect, useRef } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

let _webViewRef: any = null;
let _enabled = true;

export const SoundEngine = {
  play: (type: "coin" | "yarrow") => {
    if (!_enabled || Platform.OS === "web" || !_webViewRef) return;
    _webViewRef.injectJavaScript(
      `if (typeof playSound === 'function') { playSound('${type}'); } true;`
    );
  },
  setEnabled: (enabled: boolean) => {
    _enabled = enabled;
  },
  isEnabled: () => _enabled,
};

const SOUND_HTML = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"/></head><body><script>
var ctx;
function getCtx(){
  if(!ctx) ctx=new(window.AudioContext||window.webkitAudioContext)();
  if(ctx.state==='suspended') ctx.resume().catch(function(){});
  return ctx;
}
function playSound(type){
  var c=getCtx();
  if(type==='coin'){
    [0,0.28,0.54].forEach(function(delay){
      var t=c.currentTime+delay;
      var osc=c.createOscillator();
      var gain=c.createGain();
      var filt=c.createBiquadFilter();
      filt.type='bandpass';
      filt.frequency.value=2400+Math.random()*600;
      filt.Q.value=2;
      osc.type='sine';
      osc.frequency.setValueAtTime(1400+Math.random()*500,t);
      osc.frequency.exponentialRampToValueAtTime(280,t+0.18);
      gain.gain.setValueAtTime(0.0001,t);
      gain.gain.linearRampToValueAtTime(0.28,t+0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001,t+0.28);
      osc.connect(filt);filt.connect(gain);gain.connect(c.destination);
      osc.start(t);osc.stop(t+0.32);
    });
    // Landing thud
    var t2=c.currentTime+1.0;
    var osc2=c.createOscillator();
    var g2=c.createGain();
    osc2.type='sine';
    osc2.frequency.setValueAtTime(120,t2);
    osc2.frequency.exponentialRampToValueAtTime(50,t2+0.15);
    g2.gain.setValueAtTime(0.0001,t2);
    g2.gain.linearRampToValueAtTime(0.18,t2+0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001,t2+0.2);
    osc2.connect(g2);g2.connect(c.destination);
    osc2.start(t2);osc2.stop(t2+0.22);
  } else if(type==='yarrow'){
    for(var i=0;i<5;i++){
      (function(idx){
        var t=c.currentTime+idx*0.22;
        var bufSize=Math.floor(c.sampleRate*0.14);
        var buf=c.createBuffer(1,bufSize,c.sampleRate);
        var data=buf.getChannelData(0);
        for(var j=0;j<bufSize;j++) data[j]=(Math.random()*2-1)*0.1;
        var src=c.createBufferSource();
        src.buffer=buf;
        var filt=c.createBiquadFilter();
        filt.type='bandpass';
        filt.frequency.value=700+Math.random()*900;
        filt.Q.value=0.6;
        var gain=c.createGain();
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(0.5,t+0.015);
        gain.gain.exponentialRampToValueAtTime(0.001,t+0.14);
        src.connect(filt);filt.connect(gain);gain.connect(c.destination);
        src.start(t);
      })(i);
    }
  }
}
document.addEventListener('touchstart',function(){getCtx();},{passive:true});
document.addEventListener('click',function(){getCtx();},{passive:true});
<\/script></body></html>`;

export function SoundEngineView() {
  const ref = useRef<any>(null);

  useEffect(() => {
    _webViewRef = ref.current;
    return () => {
      _webViewRef = null;
    };
  }, []);

  if (Platform.OS === "web") return null;

  return (
    <View style={styles.clip} pointerEvents="none">
      <WebView
        ref={ref}
        source={{ html: SOUND_HTML }}
        style={styles.webview}
        scrollEnabled={false}
        javaScriptEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        originWhitelist={["*"]}
        onMessage={() => {}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  clip: {
    position: "absolute",
    width: 0,
    height: 0,
    overflow: "hidden",
  },
  webview: {
    width: 100,
    height: 100,
  },
});
