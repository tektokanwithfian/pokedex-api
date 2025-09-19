import { prisma } from '@/adapter/database/prisma/prisma.js'

import type { NextFunction, Request, Response } from 'express'

export async function GET(req: Request, res: Response, next: NextFunction) {
  try {
    await prisma.$queryRaw`SELECT 1`

    res.status(200).json({ status: 'ok', database: 'healthy' })
  } catch (error) {
    return next(error)
  }
}
