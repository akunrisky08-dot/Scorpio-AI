import express from "express"
import OpenAI from "openai"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())
app.use(express.static("public"))

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

app.post("/ai", async (req,res) => {

  const userMessage = req.body.message

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "Kamu adalah AI pintar yang menjawab pertanyaan dengan jelas dan aman."
      },
      {
        role: "user",
        content: userMessage
      }
    ]
  })

  res.json({
    reply: completion.choices[0].message.content
  })

})

app.listen(3000, () => {
  console.log("Server berjalan")
})