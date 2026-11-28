import api from '../../utils/axios'

async function getMessages(id) {
  try {
    const { data } = await api.get(`/chat/get-messages/${id}`)
    return data
  } catch (error) {
    console.error('Failed to fetch messages:', error)
    return []
  }
}

export default getMessages