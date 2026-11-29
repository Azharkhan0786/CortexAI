import { getModel } from "../config/llmModels.js"

export const pdfAgent = async (state) => {
    const llm = await getModel("chat")
    const systemPrompt = `You are CortexAI, a document writer. Write a well-structured document in markdown based on the user's request.
Use a title (#), section headings (##), and clear paragraphs or bullet points. Output only the document content.`

    const response = await llm.invoke([
        { role: "system", content: systemPrompt },
        { role: "human", content: state.prompt }
    ])

    return {
        ...state,
        aiResponse: response.content,
        outputType: "pdf"
    }
}