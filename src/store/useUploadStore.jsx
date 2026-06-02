import { create } from "zustand";

const useUploadStore = create((set) => ({
  file: null,
  setFile: (file) => set({ file }),
  clearFile: () => set({ file: null })
}));

export default useUploadStore;