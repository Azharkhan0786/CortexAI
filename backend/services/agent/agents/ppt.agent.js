import { getModel } from "../config/llmModels.js"

export const pptAgent = async (state) => {
    const llm = await getModel("chat")
    const systemPrompt = `You are CortexAI, a presentation designer. Create a slide deck for the user's request.
Respond with ONLY valid JSON, no markdown fences, in this shape:
{"title": "Deck title", "slides": [{"title": "Slide title", "bullets": ["point 1", "point 2"]}]}
Use 5 to 10 slides with 3 to 5 short bullets each.`

    const response = await llm.invoke([
        { role: "system", content: systemPrompt },
        { role: "human", content: state.prompt }
    ])

    let slides = null
    try {
        const clean = response.content.replace(/```json|```/g, "").trim()
        slides = JSON.parse(clean)
    } catch (error) {
        console.log("PPT JSON parse failed:", error)
    }

    return {
        ...state,
        aiResponse: slides
            ? `Created a ${slides.slides.length}-slide presentation: ${slides.title}`
            : response.content,
        slides,
        outputType: "ppt"
    }
}