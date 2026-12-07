import axios from "axios"
import { useUserStore } from "../store/useUserStore"

const apiInstance = axios.create({
    baseURL: "https://api.kitek-pg.ru/api/marketplace/",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
})


const registerUser = async (user) => {
    const res = await apiInstance.post("/auth/register", user)
    return res.data
}
const loginUser = async (user) => {
    const res = await apiInstance.post("/auth/login", user)
    return res.data
}
const getItems = async () => {
    const res = await apiInstance.get("/items")
    return res.data
}
const getStats = async () => {
    const res = await apiInstance.get("/stats")
    return res.data
}
const getItem = async () => {
    const res = await apiInstance.get(`/items/${id}`)
    return res.data
}
const getItemBids = async () => {
    const res = await apiInstance.get(`/w/${id}/bids`)
    return res.data
}
const getMyBids = async () => {
    const res = await apiInstance.post(`/bids/my`)
    return res.data
}
const sendItems = async (item) => {
    const res = await apiInstance.post(`/items`, item)
    return res.data
}
const deleteItems = async (id) => {
    const res = await apiInstance.delete(`/items/${id}`)
    return res.data
}
const createBid = async ({id, amount}) => {
    const res = await apiInstance.post(`/items/${id}/bids`, amount)
    return res.data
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
    sendItems,
    deleteItems,
    createBid,
    loginUser,
    registerUser,
}