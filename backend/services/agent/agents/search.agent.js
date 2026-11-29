import { getModel } from "../config/llmModels.js"

export const searchAgent = async (state) => {
    const res = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.TAVILY_API_KEY}`
        },
        body: JSON.stringify({
            query: state.prompt,
            max_results: 5
        })
    })

    if (!res.ok) {
        return { ...state, aiResponse: "Search failed. Please try again." }
    }

    const { results = [] } = await res.json()
    const context = results
        .map((r, i) => `[${i + 1}] ${r.title}\n${r.url}\n${r.content}`)
        .join("\n\n")

    const llm = await getModel("chat")
    const response = await llm.invoke([
        {
            role: "system",
            content: "You are CortexAI. Answer the question using only the search results provided. Be concise and cite sources by their [number]."
        },
        {
            role: "human",
            content: `Question: ${state.prompt}\n\nSearch results:\n${context}`
        }
    ])

    return {
        ...state,
        aiResponse: response.content,
        sources: results.map((r) => ({ title: r.title, url: r.url }))
    }
}