import { typesense } from '@/adapter/search/typesense/typesense-client.js'

import type { CollectionFieldSchema } from 'typesense/lib/Typesense/Collection.js'

export async function create({
  name,
  fields,
}: {
  name: string
  fields: Record<string, any>[]
}): Promise<{
  result: { ok: boolean } | null
  error: Error | null
}> {
  try {
    const { ok } = await typesense
      .collections()
      .create({
        name,
        fields: fields as CollectionFieldSchema[],
        enable_nested_fields: true,
      })
      .then(() => ({ ok: true }))
      .catch((error) => {
        throw error
      })
    return { result: { ok }, error: null }
  } catch (error) {
    return { result: null, error: error as Error }
  }
}

export async function exists({ name }: { name: string }): Promise<{
  result: { ok: boolean } | null
  error: Error | null
}> {
  try {
    const { ok } = await typesense
      .collections(name)
      .retrieve()
      .then(() => ({ ok: true }))
      .catch((error) => {
        throw error
      })
    return { result: { ok }, error: null }
  } catch (error) {
    return { result: null, error: error as Error }
  }
}

export async function count({ name }: { name: string }): Promise<{
  result: { count: number } | null
  error: Error | null
}> {
  try {
    const result = await typesense
      .collections(name)
      .retrieve()
      .then((collection) => ({ count: collection.num_documents }))
      .catch((error) => {
        throw error
      })
    return { result, error: null }
  } catch (error) {
    return { result: null, error: error as Error }
  }
}

const collection = {
  create,
  exists,
  count,
}

export default collection
