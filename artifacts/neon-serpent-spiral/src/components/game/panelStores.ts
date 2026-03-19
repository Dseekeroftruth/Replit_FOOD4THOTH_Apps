import { create } from 'zustand';

interface PanelStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const makePanel = () => create<PanelStore>((set) => ({
  isOpen: false,
  open:  () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
}));

export const useMapPanelStore       = makePanel();
export const useSettingsPanelStore  = makePanel();
export const useInventoryPanelStore = makePanel();
