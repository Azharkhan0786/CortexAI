import api from "../../utils/axios"

export const createConversation = async () => {
    const { data } = await api.post("/chat/create-conversation")
    return data
}