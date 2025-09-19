import { prisma } from '@/adapter/database/prisma/prisma.js'
import typesense from '@/adapter/search/typesense/typesense.js'

import { fields } from './pokemon-search-fields.js'

import type { Pokemon } from '@prisma/client'

const COLLECTION = 'pokemon'

export async function create(
  { data }: { data: Omit<Pokemon, 'id' | 'createdAt' | 'updatedAt'> },
) {
  try {
    const result = await prisma.pokemon.create({
      data,
    })
    if (!result) {
      throw new Error('Error creating Pokemon, no result')
    }

    await typesense.document.create({
      name: COLLECTION,
      document: data,
      fields,
    })

  } catch (error) {
    console.error('Error creating Pokemon:', error)
    throw error
  }
}