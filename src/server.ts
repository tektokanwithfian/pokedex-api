import 'dotenv/config'

import http from 'http'

// import { prisma } from '@/adapter/database/prisma/prisma.js'

import app from './app.js'

const PORT = process.env.PORT || 8080

const server = http.createServer(app)

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

// const signals = {
//   SIGHUP: 1,
//   SIGINT: 2,
//   SIGTERM: 15,
// }

// const shutdown = (signal: keyof typeof signals, value: number) => {
//   console.log(`Received ${signal}. Starting graceful shutdown...`)

//   server.close(async () => {
//     console.log('HTTP server closed.')

//     try {
//       await prisma.$disconnect()
//       console.log('Prisma client disconnected.')
//     } catch (error) {
//       console.error('Error disconnecting Prisma:', error)
//     }

//     console.log('Shutdown complete.')
//     process.exit(128 + value)
//   })
// }

// Object.keys(signals).forEach((signal) => {
//   process.on(signal as keyof typeof signals, () => {
//     shutdown(signal as keyof typeof signals, signals[signal as keyof typeof signals])
//   })
// })