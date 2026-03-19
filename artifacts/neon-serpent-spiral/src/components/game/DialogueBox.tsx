import React, { useEffect, useRef } from 'react';
import { useGameStore } from '../../game/gameState';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-end justify-center pb-4 sm:pb-8 px-3 sm:px-8 bg-black/70 backdrop-blur-sm"
      >
        <div
          className="w-full max-w-4xl bg-black border-4 relative"
          style={{
            borderColor: character.color,
            boxShadow: `0 0 30px ${character.color}66, inset 0 0 20px ${character.color}11`,
          }}
        >
          {/* Header bar with portrait */}
          <div
            className="w-full px-4 py-2 flex items-center gap-3 border-b-2"
            style={{ borderColor: character.color + '44', background: character.color + '22' }}
          >
            {/* Portrait thumbnail */}
            <div
              className="relative overflow-hidden flex-shrink-0"
              style={{
                width: 44,
                height: 44,
                border: `2px solid ${character.color}`,
                boxShadow: `0 0 10px ${character.color}88`,
              }}
            >
              {character.portraitUrl ? (
                <>
                  <img
                    src={character.portraitUrl}
                    alt={character.name}
                    className="w-full h-full object-cover object-top"
                    draggable={false}
                  />
                  {/* Scanline overlay on portrait */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-25"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.6) 2px, rgba(0,0,0,0.6) 4px)',
                    }}
                  />
                </>
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center text-xl"
                  style={{ background: `${character.color}22`, color: character.color }}
                >
                  ◈
                </div>
              )}
            </div>

            {/* Name + subtitle */}
            <div className="flex-1 min-w-0">
              <h3
                className="font-display text-lg leading-none truncate"
                style={{ color: character.color, textShadow: `0 0 8px ${character.color}` }}
              >
                {node.speaker}
              </h3>
              {character.subtitle && (
                <p className="text-xs opacity-50 font-sans truncate" style={{ color: character.color }}>
                  {character.subtitle}
                </p>
              )}
            </div>

            {/* Corner decoration */}
            <div className="ml-auto text-xs font-display opacity-30 flex-shrink-0" style={{ color: character.color }}>
              ◈
            </div>
          </div>

          {/* Dialogue text + choices */}
          <div className="p-5 sm:p-6">
            <p className="text-base sm:text-lg leading-relaxed text-white mb-5 font-sans">
              {node.text}
            </p>

            <div className="flex flex-col gap-2">
              {visibleChoices.map((choice, idx) => (
                <button
                  key={idx}
                  ref={(el) => { choiceRefs.current[idx] = el; }}
                  onClick={() => handleChoice(choice)}
                  className="text-left px-4 py-3 border-l-4 border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-white font-sans text-sm sm:text-base leading-snug group"
                  style={{ borderLeftColor: character.color }}
                >
                  <span
                    className="opacity-40 mr-2 group-hover:opacity-100 transition-opacity"
                    style={{ color: character.color }}
                  >
                    ▶
                  </span>
                  {choice.text}
                </button>
              ))}

              {visibleChoices.length === 0 && (
                <button
                  onClick={() => continueDialogue(null)}
                  className="text-left px-4 py-3 border-l-4 border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-white/60 font-sans text-sm italic"
                  style={{ borderLeftColor: character.color }}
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
