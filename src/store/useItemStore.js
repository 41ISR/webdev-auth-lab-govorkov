import { create } from "zustand"
import { api } from "../api/api"

export const useItemStore = create((set) => ({
    items: [],
    getItems: async () => {
        try {
            const items = await api.getItems()
            set({ items })
        } catch (err) {
            console.error(err)
        }
    },
    stats: null,
    setStats: (data) => set({ stats: data }),
}))
