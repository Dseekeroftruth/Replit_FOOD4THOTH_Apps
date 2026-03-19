import React, { useEffect, useRef } from 'react';
import { useGameStore } from '../../game/gameState';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';
const NPC_PNG_MAP: Record<string, string> = { 'oracle': 'oracle-9' };
const getPortraitPng = (id: string) =>
  `${import.meta.env.BASE_URL}images/${NPC_PNG_MAP[id] ?? id}.png`;

export const DialogueBox = () => {
  const state = useGameStore();
  const { activeDialogue, continueDialogue } = state;
  const choiceRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (activeDialogue) {
      choiceRefs.current[0]?.focus();
    }
  }, [activeDialogue?.nodeId]);

  if (!activeDialogue) return null;

  const character = CHARACTERS[activeDialogue.characterId];
  if (!character) return null;

  const node = character.dialogueNodes[activeDialogue.nodeId];
  if (!node) return null;

  const visibleChoices = node.choices.filter(c => !c.condition || c.condition(state));

  const handleChoice = (choice: typeof node.choices[0]) => {
    playBloop();
    if (choice.action) choice.action(state);
    continueDialogue(choice.nextNode);
  };

  return (
    <AnimatePresence>
      <motion.div
        key={activeDialogue.nodeId}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.25, type: 'spring', damping: 22 }}
        className="fixed inset-0 z-50 flex items-end justify-center pb-4 sm:pb-6 px-3 sm:px-6"
        style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(4px)' }}
      >
        <div
          className="w-full max-w-4xl relative"
          style={{
            background: '#040008',
            border: `2px solid ${character.color}`,
            boxShadow: `0 0 40px ${character.color}55, 0 0 80px ${character.color}22, inset 0 0 30px ${character.color}08`,
          }}
        >
          {/* Comic-panel corner tabs */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2" style={{ borderColor: character.color }} />
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2" style={{ borderColor: character.color }} />
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2" style={{ borderColor: character.color }} />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2" style={{ borderColor: character.color }} />

          {/* Character header */}
          <div
            className="flex items-center gap-4 px-4 py-3 border-b"
            style={{
              borderColor: character.color + '33',
              background: `linear-gradient(135deg, ${character.color}18 0%, transparent 60%)`
            }}
          >
            {/* Portrait — now a real SVG */}
            <div
              className="flex-shrink-0 overflow-hidden relative"
              style={{
                width: 68,
                height: 68,
                border: `1.5px solid ${character.color}`,
                boxShadow: `0 0 16px ${character.color}66, inset 0 0 10px ${character.color}22`,
              }}
            >
              <img
                src={getPortraitPng(activeDialogue.characterId)}
                alt={activeDialogue.characterId}
                style={{ width: 68, height: 68, objectFit: 'cover', objectPosition: 'top', display: 'block' }}
              />
              {/* Scanline overlay on portrait */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.25) 2px, rgba(0,0,0,0.25) 4px)',
                }}
              />
            </div>

            {/* Name + subtitle */}
            <div className="flex-1 min-w-0">
              <h3
                className="font-display text-xl sm:text-2xl leading-none tracking-widest"
                style={{ color: character.color, textShadow: `0 0 12px ${character.color}` }}
              >
                {node.speaker}
              </h3>
              {character.subtitle && (
                <p className="text-xs mt-1 font-sans tracking-wider uppercase" style={{ color: character.color + '66' }}>
                  {character.subtitle}
                </p>
              )}
              {/* Waveform decoration */}
              <div className="flex items-center gap-0.5 mt-2">
                {[3,5,2,7,4,6,3,5,2,4,6,3,7,4,5,2,3,6].map((h, i) => (
                  <div key={i} className="flex-shrink-0" style={{
                    width: 2, height: h * 1.5,
                    background: character.color,
                    opacity: 0.3 + (i % 3) * 0.2,
                  }} />
                ))}
              </div>
            </div>

            {/* Corner glyph */}
            <div
              className="flex-shrink-0 font-display text-2xl"
              style={{ color: character.color + '44', textShadow: `0 0 8px ${character.color}` }}
            >
              ◈
            </div>
          </div>

          {/* Dialogue text + choices */}
          <div className="p-5 sm:p-6">
            <p
              className="text-base sm:text-lg leading-relaxed text-white mb-5 font-sans"
              style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
            >
              {node.text}
            </p>

            <div className="flex flex-col gap-2">
              {visibleChoices.map((choice, idx) => (
                <button
                  key={idx}
                  ref={(el) => { choiceRefs.current[idx] = el; }}
                  onClick={() => handleChoice(choice)}
                  className="text-left px-4 py-3 text-white font-sans text-sm sm:text-base leading-snug group relative overflow-hidden transition-all"
                  style={{
                    borderLeft: `3px solid ${character.color}`,
                    border: `1px solid ${character.color}22`,
                    borderLeftWidth: 3,
                    background: `${character.color}08`,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = `${character.color}18`)}
                  onMouseLeave={e => (e.currentTarget.style.background = `${character.color}08`)}
                >
                  {/* Hover fill effect */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(90deg, ${character.color}10 0%, transparent 100%)` }} />
                  <span className="relative z-10">
                    <span className="opacity-40 mr-2 group-hover:opacity-100 transition-opacity" style={{ color: character.color }}>▶</span>
                    {choice.text}
                  </span>
                </button>
              ))}

              {visibleChoices.length === 0 && (
                <button
                  onClick={() => continueDialogue(null)}
                  className="text-left px-4 py-3 text-white/50 font-sans text-sm italic transition-all group"
                  style={{ borderLeft: `3px solid ${character.color}`, border: `1px solid ${character.color}22`, borderLeftWidth: 3 }}
                  onMouseEnter={e => (e.currentTarget.style.background = `${character.color}12`)}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span className="mr-2" style={{ color: character.color }}>▶</span>
                  [End conversation]
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
