import api from '../../utils/axios'
import React from 'react'

async function logOut() {
    try {
        const { data } = await api.post("/auth/logout")
        return data
    } catch (error) {
        console.error("Logout failed:", error)
        throw error
    }
}

export default logOut