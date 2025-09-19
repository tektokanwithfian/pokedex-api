import { typesense } from '@/adapter/search/typesense/typesense-client.js'
import collection from '@/adapter/search/typesense/typesense-collection.js'

import type { CollectionFieldSchema } from 'typesense/lib/Typesense/Collection.js'
import type {
  DocumentsExportParameters,
  SearchParams,
  SearchResponse,
} from 'typesense/lib/Typesense/Documents.js'

export async function create({
  document,
  fields = [{ name: '.*', type: 'auto' }],
  name,
}: {
  document: Record<string, any>
  fields?: Record<string, any>[]
  name: string
}): Promise<{
  result: { ok: boolean } | null
  error: Error | null
}> {
  try {
    const { result: isExists } = await collection.exists({ name })

    if (!isExists) {
      await collection.create({ name, fields })
    }

    const result = await typesense
      .collections(name)
      .documents()
      .create(document)

    if (!result) {
      throw new Error('Document was not created')
    }
    return { result: { ok: true }, error: null }
  } catch (error) {
    return { result: null, error: error as Error }
  }
}

export async function download({
  name, filter, includes, excludes,
}: {
  name: string, filter?: string, includes?: string, excludes?: string,
}): Promise<{
  result: string | null
  error: Error | null
}> {
  try {
    const { result: isExists } = await collection.exists({ name })

    if (!isExists) {
      throw new Error('Collection not found')
    }
    const params = {} as DocumentsExportParameters
    if (filter) {
      params.filter_by = filter
    }
    if (includes) {
      params.include_fields = includes
    }
    if (excludes) {
      params.exclude_fields = excludes
    }

    const result = await typesense
      .collections(name)
      .documents()
      .export(params)

    if (!result) {
      throw new Error('Document can not be exported')
    }
    return { result, error: null }
  } catch (error) {
    return { result: null, error: error as Error }
  }
}

export async function groupBy(
  { name, params }: {
    name: string, params: SearchParams<Record<string, any>>
  },
): Promise<{
  result: SearchResponse<Record<string, any>> | null
  error: Error | null
}> {
  try {
    const exists = await typesense.collections(name).exists()
    if (!exists) {
      throw new Error('Document can not be grouped')
    }

    const result = await typesense
      .collections(name)
      .documents()
      .search({ ...params, q: '*' })

    if (!result) {
      throw new Error('Document can not be grouped')
    }

    return { result, error: null }
  } catch (error) {
    return {
      result: null,
      error: error as Error,
    }
  }
}

export async function read(
  { name, params }: {
    name: string, params: SearchParams<Record<string, any>>
  },
): Promise<{
  result: SearchResponse<Record<string, any>> | null
  error: Error | null
}> {
  try {
    const exists = await typesense.collections(name).exists()
    if (!exists) {
      throw new Error('Document can not be read')
    }

    const result = await typesense
      .collections(name)
      .documents()
      .search({
        ...params,
        q: params.q || '*',
        query_by: params.query_by || '',
        page: params.page || 1,
        limit: params.limit || 10,
        sort_by: params.sort_by || 'createdAt:desc',
      })
    if (!result) {
      throw new Error('Document can not be read')
    }

    return { result, error: null }
  } catch (error) {
    return {
      result: null,
      error: error as Error,
    }
  }
}

export async function readById(
  { id, name }: {
    id: string, name: string
  },
): Promise<{
  result: Record<string, any> | null
  error: Error | null
}> {
  try {
    const result = await typesense.collections(name).documents(id).retrieve()

    if (!result) {
      throw new Error('Document can not be read')
    }

    return { result, error: null }
  } catch (error) {
    return {
      result: null,
      error: error as Error,
    }
  }
}

export async function remove(
  { id, name }: {
    id: string, name: string
  },
): Promise<{
  result: { ok: boolean } | null
  error: Error | null
}> {
  try {
    const result = await typesense.collections(name).documents(id).delete()

    if (!result) {
      throw new Error('Document can not be removed')
    }
    return { result: { ok: true }, error: null }
  } catch (error) {
    return {
      result: null,
      error: error as Error,
    }

  }
}

export async function update({
  document,
  fields = [{ name: '.*', type: 'auto' }],
  id,
  name,
}: {
  document: Record<string, any>
  fields?: CollectionFieldSchema[]
  id: string
  name: string
}): Promise<{
  result: { ok: boolean } | null
  error: Error | null
}> {
  try {
    const { result: isExists } = await collection.exists({ name })

    if (!isExists) {
      await collection.create({ name, fields })
    }

    const result = await typesense
      .collections(name)
      .documents(id)
      .update(document)

    if (!result) {
      throw new Error('Document can not be updated')
    }
    return { result: { ok: true }, error: null }
  } catch (error) {
    return { result: null, error: error as Error }
  }
}

const document = {
  create,
  download,
  groupBy,
  read,
  readById,
  remove,
  update,
}

export default document
