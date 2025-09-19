import express from 'express'

import error from '@/middleware/error.js'

import api from './api/index.js'

import type { Express } from 'express'

const app: Express = express()

app.use(express.json())

app.use('/api', api)

app.get('/', (req, res) => {
  res.send('Welcome to the Pokédex API!')
})

app.use(error.handler)

export default app
