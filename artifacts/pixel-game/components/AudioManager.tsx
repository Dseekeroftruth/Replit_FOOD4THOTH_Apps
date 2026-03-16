import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { useCallback, useEffect, useRef } from 'react';

const SOUND_FILES = {
  bit: {
    music: require('../assets/game/bit/sounds/8-bit-heaven-26287.mp3'),
    gem: require('../assets/game/bit/sounds/sfx_jump_07-80241.mp3'),
    gameover: require('../assets/game/bit/sounds/game-over-38511.mp3'),
  },
  kid: {
    music: require('../assets/game/kid/sounds/8-bit-heaven-26287.mp3'),
    gem: require('../assets/game/kid/sounds/sfx_jump_07-80241.mp3'),
    gameover: require('../assets/game/kid/sounds/game-over-38511.mp3'),
  },
  wizard: {
    music: require('../assets/game/wizard/sounds/8-bit-heaven-26287.mp3'),
    gem: require('../assets/game/wizard/sounds/sfx_jump_07-80241.mp3'),
    gameover: require('../assets/game/wizard/sounds/game-over-38511.mp3'),
  },
};

export function useAudioManager(skin: keyof typeof SOUND_FILES) {
  const skinFiles = SOUND_FILES[skin];
  const musicPlayer = useAudioPlayer(skinFiles.music);
  const gemPlayer = useAudioPlayer(skinFiles.gem);
  const gameOverPlayer = useAudioPlayer(skinFiles.gameover);
  const initializedRef = useRef(false);

  const loadAndPlay = useCallback(async () => {
    try {
      await setAudioModeAsync({ playsInSilentModeIOS: true });
      musicPlayer.volume = 0.4;
      musicPlayer.loop = true;
      musicPlayer.play();
      initializedRef.current = true;
    } catch {}
  }, [musicPlayer]);

  const playGem = useCallback(() => {
    try {
      gemPlayer.seekTo(0);
      gemPlayer.volume = 0.7;
      gemPlayer.play();
    } catch {}
  }, [gemPlayer]);

  const playGameOver = useCallback(() => {
    try {
      musicPlayer.pause();
      gameOverPlayer.seekTo(0);
      gameOverPlayer.volume = 0.8;
      gameOverPlayer.play();
    } catch {}
  }, [musicPlayer, gameOverPlayer]);

  const stopMusic = useCallback(() => {
    try { musicPlayer.pause(); } catch {}
  }, [musicPlayer]);

  const resumeMusic = useCallback(() => {
    try { musicPlayer.play(); } catch {}
  }, [musicPlayer]);

  return { loadAndPlay, playGem, playGameOver, stopMusic, resumeMusic };
}
