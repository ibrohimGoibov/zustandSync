import { create } from "zustand";

export const useBearStore = create((set) => ({
  data: [],
  getTodo: async () => {
    try {
      const res = await fetch("https://to-dos-api.softclub.tj/api/to-dos")
      const data = await res.json()
      set({ data })
    } catch (error) {
      console.error(error)
    }
  }
}))
