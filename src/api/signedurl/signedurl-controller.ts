import storage from '@/modules/storage.js'

import { schema } from './signedurl-schema.js'

import type { Request, Response } from 'express'

export async function POST(req: Request, res: Response) {
  try {
    const { key } = schema.parse(req.body)

    const { result, error } = await storage.read({ key })

    if (!result) {
      throw new Error('Error while reading data')
    }
    if (error) {
      throw error
    }

    return res.status(200).json({
      message: 'Search successful',
      data: result,
    })
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ message: 'Invalid request', details: error.message })
    }
    return res.status(500).json({ message: 'Internal Server Error' })
  }
}

export async function PUT(req: Request, res: Response) {
  try {
    const { key, type } = schema.parse(req.body)

    if (!type) {
      throw new Error('File type is required')
    }

    const { result, error } = await storage.write({ key, type })
    if (!result) {
      throw new Error('Error while reading data')
    }
    if (error) {
      throw error
    }

    return res.status(200).json({
      message: 'Search successful',
      data: result,
    })
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ message: 'Invalid request', details: error.message })
    }
    return res.status(500).json({ message: 'Internal Server Error' })
  }
}
