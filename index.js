import express from 'express'
import fetch from 'node-fetch'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const apiKey = process.env.DEEPSEEK_API_KEY
const BASE_URL = "https://api.deepseek.com/v1/chat/completions"

app.post('/v1/chat/completions', async (req, res) => {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(req.body)
    })

    const data = await response.text()
    res.setHeader("Content-Type", "application/json")
    res.send(data)
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: "proxy_error", message: err.message })
  }
})

const port = process.env.PORT || 10000
app.listen(port, () => console.log(`DeepSeek proxy running on port ${port}`))
