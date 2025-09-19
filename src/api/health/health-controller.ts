import { prisma } from '@/adapter/database/prisma/prisma.js'

import type { Request, Response } from 'express'

export async function GET(req: Request, res: Response) {
  try {
    await prisma.$queryRaw`SELECT 1`

    res.status(200).json({ status: 'ok', database: 'healthy' })
  } catch (error) {
    console.error('Health check failed:', error)
    res.status(503).json({ status: 'error', database: 'unhealthy' })
  }
}
