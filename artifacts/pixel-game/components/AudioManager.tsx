import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useCallback, useEffect } from 'react';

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

interface AudioSettings {
  sfxEnabled: boolean;
  musicEnabled: boolean;
}

export function useAudioManager(skin: keyof typeof SOUND_FILES, audioSettings: AudioSettings) {
  const { sfxEnabled, musicEnabled } = audioSettings;
  const skinFiles = SOUND_FILES[skin];
  const musicPlayer = useAudioPlayer(skinFiles.music);
  const gemPlayer = useAudioPlayer(skinFiles.gem);
  const gameOverPlayer = useAudioPlayer(skinFiles.gameover);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentModeIOS: true }).catch(() => {});
  }, []);

  const loadAndPlay = useCallback(async () => {
    try {
      musicPlayer.volume = musicEnabled ? 0.4 : 0;
      musicPlayer.loop = true;
      if (musicEnabled) musicPlayer.play();
    } catch {}
  }, [musicPlayer, musicEnabled]);

  const playGem = useCallback(() => {
    if (!sfxEnabled) return;
    try {
      gemPlayer.seekTo(0);
      gemPlayer.volume = 0.7;
      gemPlayer.play();
    } catch {}
  }, [gemPlayer, sfxEnabled]);

  const playGameOver = useCallback(() => {
    try {
      musicPlayer.pause();
      if (sfxEnabled) {
        gameOverPlayer.seekTo(0);
        gameOverPlayer.volume = 0.8;
        gameOverPlayer.play();
      }
    } catch {}
  }, [musicPlayer, gameOverPlayer, sfxEnabled]);

  const stopMusic = useCallback(() => {
    try { musicPlayer.pause(); } catch {}
  }, [musicPlayer]);

  const resumeMusic = useCallback(() => {
    if (!musicEnabled) return;
    try { musicPlayer.play(); } catch {}
  }, [musicPlayer, musicEnabled]);

  // React to musicEnabled changes while playing
  useEffect(() => {
    try {
      musicPlayer.volume = musicEnabled ? 0.4 : 0;
    } catch {}
  }, [musicEnabled, musicPlayer]);

  return { loadAndPlay, playGem, playGameOver, stopMusic, resumeMusic };
}
