import { aggregate } from '@/modules/search.js'

import { schema } from './aggregate-schema.js'

import type { Pokemon } from '@prisma/client'
import type { Request, Response } from 'express'

export async function GET(req: Request, res: Response) {
  try {
    const { paging, query } = schema.parse(req.query)

    const { result, error } = await aggregate<Pokemon>({
      name: 'pokemon',
      paging,
      query,
    })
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
