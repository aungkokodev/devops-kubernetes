const path = require('path')
const dotenv = require('dotenv')
const express = require('express')
const app = express()

dotenv.config()

app.get('/', (req, res) => {
  res.sendFile(path.resolve('./public/index.html'))
})

app.get('/url', (req, res) => {
  res.sendFile(path.resolve('./public/url.html'))
})

const PORT = process.env.PORT || 8080

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
