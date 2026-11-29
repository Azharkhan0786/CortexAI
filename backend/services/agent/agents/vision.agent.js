import { getModel } from "../config/llmModels.js"

export const imageGenerationAgent = async (state) => {
    const llm = await getModel("chat")
    const refined = await llm.invoke([
        {
            role: "system",
            content: "Rewrite the user's request as a detailed image generation prompt (subject, style, lighting, composition). Output only the prompt."
        },
        { role: "human", content: state.prompt }
    ])
    const imagePrompt = refined.content

    const res = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-image-1",
            prompt: imagePrompt,
            size: "1024x1024"
        })
    })

    if (!res.ok) {
        console.log(await res.text())
        return { ...state, aiResponse: "Image generation failed. Please try again." }
    }

    const { data } = await res.json()
    const imageUrl = `data:image/png;base64,${data[0].b64_json}`

    return {
        ...state,
        aiResponse: "Here's your generated image.",
        imageUrl,
        imagePrompt
    }
}