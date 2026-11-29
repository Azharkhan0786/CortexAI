import { getModel } from "../config/llmModels.js"

export const codingAgent = async (state) => {
    const llm = await getModel("coding")
    const systemPrompt = "You are CortexAI, an expert coding assistant. Write clean, correct code with brief explanations. Use markdown code blocks with the language specified."
    const response = await llm.invoke([
        {
            role: "system",
            content: systemPrompt
        },
        {
            role: "human",
            content: state.prompt
        }
    ])

    return {
        ...state,
        aiResponse: response.content
    }
}