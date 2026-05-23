require("dotenv").config()
// console.log(process.env.GEMINI_API_KEY)

const express = require("express")
const cors = require("cors")
const { GoogleGenerativeAI } = require("@google/generative-ai")

const app = express()

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
})

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.json({
    message: "CareerForge AI backend is running",
  })
})

app.post("/analyze-resume", async (req, res) => {
  const { resumeText } = req.body

  console.log("Resume received from frontend:")
  console.log(resumeText)

  try {
    
      const result = await model.generateContent(`
        You are a professional ATS resume reviewer.

        Analyze the resume below.

        IMPORTANT:
        - Return ONLY raw JSON
        - Do NOT use markdown
        - Do NOT use \`\`\`
        - Do NOT explain anything
        - Do NOT add extra text

        Required JSON format:

        {
        "score": 85,
        "strengths": [
            "point 1",
            "point 2",
            "point 3"
        ],
        "improvements": [
            "point 1",
            "point 2",
            "point 3"
        ]
        }

        Resume:
        ${resumeText}
        `)
    const response = await result.response
    const text = response.text()

    console.log("Raw AI response:")
    console.log(text)
    console.log(text)

    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim()

    const analysis = JSON.parse(cleanedText)

    res.json(analysis)
  } catch (error) {
    console.log("AI ERROR:")
    console.log(error)

    res.status(500).json({
      error: "AI analysis failed",
    })
  }
})

const PORT = 8000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})