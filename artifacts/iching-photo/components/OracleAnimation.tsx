import React, { useEffect, useRef } from "react";
import { useIChing } from "@/context/IChingContext";
import { AnimatedSprite } from "@/components/AnimatedSprite";
import { Animated3DCoins } from "@/components/Animated3DCoins";

interface OracleAnimationProps {
  visible: boolean;
  animKey: number;
  onComplete?: () => void;
}

export function OracleAnimation({ visible, animKey, onComplete }: OracleAnimationProps) {
  const { animationMode } = useIChing();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (visible && animationMode === "none") {
      const t = setTimeout(() => onCompleteRef.current?.(), 0);
      return () => clearTimeout(t);
    }
  }, [visible, animKey, animationMode]);

  if (animationMode === "yarrow") {
    return <AnimatedSprite visible={visible} animKey={animKey} onComplete={onComplete} />;
  }

  if (animationMode === "coin3d") {
    return <Animated3DCoins visible={visible} animKey={animKey} onComplete={onComplete} />;
  }

  return null;
}
