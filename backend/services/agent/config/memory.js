import redis from "../../../shared/redis/redis.js"
import { getMessages } from "../utils/getMessages.js"

const MEMORY_TTL_SECONDS = 24 * 60 * 60
const MAX_MEMORY_MESSAGES = 20
const memoryKey = (conversationId) => `messages-v2-${conversationId}`

const loadMessages = async (conversationId) => {
    const messages = await getMessages(conversationId)
    if (!Array.isArray(messages)) {
        throw new Error(`Unable to load memory for conversation ${conversationId}`)
    }

    return messages
        .map(({ role, content }) => ({ role, content }))
        .slice(-MAX_MEMORY_MESSAGES)
}

export const getMemory = async (conversationId) => {
    const key = memoryKey(conversationId)
    const cached = await redis.get(key)
    if (cached) {
        return JSON.parse(cached)
    }

    const messages = await loadMessages(conversationId)
    await redis.set(key, JSON.stringify(messages), "EX", MEMORY_TTL_SECONDS)

    return messages
}

export const addMessage = async (conversationId, role, content) => {
    const key = memoryKey(conversationId)
    const rawMessages = await redis.get(key)
    const messages = rawMessages ? JSON.parse(rawMessages) : await loadMessages(conversationId)
    messages.push({
        role, content
    })

    await redis.set(key, JSON.stringify(messages.slice(-MAX_MEMORY_MESSAGES)), "EX", MEMORY_TTL_SECONDS)
}