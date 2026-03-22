import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Animated } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ORACLE_TYPOGRAPHY, CLASSIC_TYPOGRAPHY } from "@/constants/OracleTypography";
import type { TextStyle } from "react-native";

const STORAGE_KEY = "@typography_mode";

interface TypographyContextValue {
  isOracle: boolean;
  toggle: () => void;
  T: Record<string, TextStyle>;
  fadeAnim: Animated.Value;
}

const TypographyContext = createContext<TypographyContextValue>({
  isOracle: false,
  toggle: () => {},
  T: CLASSIC_TYPOGRAPHY,
  fadeAnim: new Animated.Value(1),
});

export function TypographyProvider({ children }: { children: React.ReactNode }) {
  const [isOracle, setIsOracle] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val === "oracle") setIsOracle(true);
    });
  }, []);

  const toggle = useCallback(() => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 160,
      useNativeDriver: true,
    }).start(() => {
      setIsOracle((prev) => {
        const next = !prev;
        AsyncStorage.setItem(STORAGE_KEY, next ? "oracle" : "classic");
        return next;
      });
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }).start();
    });
  }, [fadeAnim]);

  const T = isOracle ? ORACLE_TYPOGRAPHY : CLASSIC_TYPOGRAPHY;

  return (
    <TypographyContext.Provider value={{ isOracle, toggle, T, fadeAnim }}>
      {children}
    </TypographyContext.Provider>
  );
}

export function useTypography() {
  return useContext(TypographyContext);
}
