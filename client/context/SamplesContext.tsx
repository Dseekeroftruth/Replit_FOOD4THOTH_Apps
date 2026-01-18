import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Sample, PadAssignment } from "@/types/sample";
import { PadColors } from "@/constants/theme";

interface SamplesContextType {
  samples: Sample[];
  padAssignments: PadAssignment[];
  isLoading: boolean;
  addSample: (sample: Sample) => Promise<void>;
  removeSample: (id: string) => Promise<void>;
  updateSample: (id: string, updates: Partial<Sample>) => Promise<void>;
  assignToPad: (padIndex: number, sampleId: string) => Promise<void>;
  unassignPad: (padIndex: number) => Promise<void>;
  getSampleForPad: (padIndex: number) => Sample | undefined;
}

const SamplesContext = createContext<SamplesContextType | undefined>(undefined);

const SAMPLES_KEY = "@tvdj_samples";
const PADS_KEY = "@tvdj_pads";

export function SamplesProvider({ children }: { children: ReactNode }) {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [padAssignments, setPadAssignments] = useState<PadAssignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [samplesData, padsData] = await Promise.all([
        AsyncStorage.getItem(SAMPLES_KEY),
        AsyncStorage.getItem(PADS_KEY),
      ]);
      
      if (samplesData) {
        setSamples(JSON.parse(samplesData));
      }
      if (padsData) {
        setPadAssignments(JSON.parse(padsData));
      }
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSamples = async (newSamples: Sample[]) => {
    try {
      await AsyncStorage.setItem(SAMPLES_KEY, JSON.stringify(newSamples));
      setSamples(newSamples);
    } catch (error) {
      console.error("Failed to save samples:", error);
    }
  };

  const savePadAssignments = async (newAssignments: PadAssignment[]) => {
    try {
      await AsyncStorage.setItem(PADS_KEY, JSON.stringify(newAssignments));
      setPadAssignments(newAssignments);
    } catch (error) {
      console.error("Failed to save pad assignments:", error);
    }
  };

  const addSample = async (sample: Sample) => {
    const newSamples = [...samples, sample];
    await saveSamples(newSamples);
  };

  const removeSample = async (id: string) => {
    const newSamples = samples.filter((s) => s.id !== id);
    const newAssignments = padAssignments.filter((p) => p.sampleId !== id);
    await Promise.all([
      saveSamples(newSamples),
      savePadAssignments(newAssignments),
    ]);
  };

  const updateSample = async (id: string, updates: Partial<Sample>) => {
    const newSamples = samples.map((s) =>
      s.id === id ? { ...s, ...updates } : s
    );
    await saveSamples(newSamples);
  };

  const assignToPad = async (padIndex: number, sampleId: string) => {
    const existingIndex = padAssignments.findIndex((p) => p.padIndex === padIndex);
    const color = PadColors[padIndex % PadColors.length];
    
    let newAssignments: PadAssignment[];
    if (existingIndex >= 0) {
      newAssignments = [...padAssignments];
      newAssignments[existingIndex] = { padIndex, sampleId, color };
    } else {
      newAssignments = [...padAssignments, { padIndex, sampleId, color }];
    }
    
    await savePadAssignments(newAssignments);
  };

  const unassignPad = async (padIndex: number) => {
    const newAssignments = padAssignments.filter((p) => p.padIndex !== padIndex);
    await savePadAssignments(newAssignments);
  };

  const getSampleForPad = (padIndex: number): Sample | undefined => {
    const assignment = padAssignments.find((p) => p.padIndex === padIndex);
    if (!assignment) return undefined;
    return samples.find((s) => s.id === assignment.sampleId);
  };

  return (
    <SamplesContext.Provider
      value={{
        samples,
        padAssignments,
        isLoading,
        addSample,
        removeSample,
        updateSample,
        assignToPad,
        unassignPad,
        getSampleForPad,
      }}
    >
      {children}
    </SamplesContext.Provider>
  );
}

export function useSamples() {
  const context = useContext(SamplesContext);
  if (!context) {
    throw new Error("useSamples must be used within a SamplesProvider");
  }
  return context;
}
