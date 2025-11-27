// app.js
const express = require('express')
const { createServer } = require('http')
const WebSocket = require('ws')

const app = express()
const server = createServer(app)

// Render exposes a single port via process.env.PORT (default 10000 locally)
const port = process.env.PORT || 8000

// WebSocket server mounted at /ws
const wss = new WebSocket.Server({ server, path: '/ws' })

// Simple HTTP route (optional, useful for quick checks)
app.get('/', (req, res) => {
  res.send('WebSocket tunnel server is running')
})

app.get('/healthz', (req, res) => {
  res.status(200).send('OK')
})

// Handle WebSocket connections
wss.on('connection', (ws) => {
  console.log('WebSocket client connected')

  // Example "tunnel": echo messages back
  ws.on('message', (message) => {
    console.log('Received:', message.toString())

    // Here you could forward this to another service, queue, etc.
    ws.send(`tunnel: ${message.toString()}`)
  })

  ws.on('close', () => {
    console.log('WebSocket client disconnected')
  })

  ws.on('error', (err) => {
    console.error('WebSocket error', err)
  })
})

server.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})
