import express from 'express'

import api from './api/index.js'

import type { Express } from 'express'

const app: Express = express()

app.use(express.json())

app.use('/api', api)

app.get('/', (req, res) => {
  res.send('Welcome to the Pokédex API!')
})

export default app
