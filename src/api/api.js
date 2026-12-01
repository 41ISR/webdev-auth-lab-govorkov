import axios from "axios"
import { useUserStore } from "../store/useUserStore"

const apiInstance = axios.create({
    baseURL: "https://api.kitek-pg.ru/api/marketplace/",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
})

const getItems = async () => {
    const res = await apiInstance.get("/items")
    return res
}
const getStats = async () => {
    const res = await apiInstance.get("/stats")
    return res
}
const getItem = async () => {
    const res = await apiInstance.get(`/items/${id}`)
    return res
}
const getItemBids = async () => {
    const res = await apiInstance.get(`/items/${id}/bids`)
    return res
}
const getMyBids = async () => {
    const res = await apiInstance.get("/bids/my")
    return res
}
apiInstance.interceptors.request.use((config) => {
    const { session } = useUserStore.getState()

    if (session?.token) {
        config.headers.Authorization = `Bearer ${session.token}`
    }
    
    return config
})

export const api = {
    getItems,
    getStats,
    getItem,
    getItemBids,
    getMyBids,
}