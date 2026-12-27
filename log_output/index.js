const crypto = require('node:crypto')
const dotenv = require('dotenv')
const express = require('express')
const app = express()

dotenv.config()

const PORT = process.env.PORT || 3000

const randomString = crypto.randomUUID()
const getStatus = () => `${new Date().toISOString()}: ${randomString}`

const logOutput = () => {
  console.log(getStatus())
}

logOutput()
setInterval(logOutput, 5000)

app.get('/', (req, res) => {
  res.send(getStatus())
})

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
