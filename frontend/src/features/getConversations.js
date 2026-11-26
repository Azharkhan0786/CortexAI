import api from "../../utils/axios"

export const getConversations = async () => {
    const { data } = await api.get("/chat/get-conversations")
    if (!Array.isArray(data)) {
        throw new TypeError("Expected the conversations endpoint to return an array")
    }
    return data
}