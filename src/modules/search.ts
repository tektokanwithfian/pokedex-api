import search from '@/adapter/search/index.js'
import type { Paging, Query } from '@/types/search.js'

import type {
  SearchParams, SearchResponseFacetCountSchema,
} from 'typesense/lib/Typesense/Documents.js'

export async function aggregate<T>(
  { name, paging, query }: {
    name: string, paging?: Paging, query: Query,
  },
): Promise<{
  result: {
    facet: SearchResponseFacetCountSchema<Record<string, any>>[] | null
    group: { key: string[], items: T[], found?: number }[] | null
    paging: Paging
    query: Query
    items: T[]
  } | null
  error: Error | null
}> {
  const params = {
    q: query.keyword,
    query_by: query.field,
    sort_by: query.order,
  } as SearchParams<Record<string, any>>

  if (paging) {
    const { limit, page } = paging

    params.limit = limit || 20
    params.page = page || 1
  }

  if (query.filter) {
    params.filter_by = query.filter
  }

  if (query.facet) {
    if (query.facet.by) {
      params.facet_by = query.facet.by
      if (query.facet.limit) {
        params.max_facet_values = query.facet.limit
      }
    }
    if (query.facet.query) {
      params.facet_query = query.facet.query
    }
  }

  if (query.group) {
    if (query.group.by) {
      params.group_by = query.group.by
    }
    if (query.group.limit) {
      params.group_limit = query.group.limit
    }
  }

  const { result, error } = await search.typesense.document.read({ name, params })

  if (!result || error) {
    return {
      result: {
        facet: null,
        group: null,
        paging: paging || {},
        query,
        items: [] as T[],
      },
      error: null,
    }
  }

  if (paging) {
    paging.count = result && result.found > 0 ? result.found : 0
    paging.total = result && result.found > 0 ? Math.ceil(result.found / paging.limit!) : 0
    paging.page = result && result.page ? result.page : 1
  }

  const items = result && result.hits ? (result.hits.map((hit) => hit.document) as T[]) : []

  const group =
    result && result.grouped_hits
      ? result.grouped_hits.map(({
        group_key: key, hits, found,
      }) => ({
        key,
        found: found || 0,
        items: hits.map((hit) => hit.document) as T[],
      }))
      : null

  return {
    result: {
      facet: result?.facet_counts || [],
      group,
      paging: paging || {},
      query,
      items,
    },
    error: null,
  }
}

export async function get<T>(
  { name, paging, query }: {
    name: string, paging: Paging, query: Query
  },
): Promise<{
  result: {
    paging: Paging
    query: Query
    items: T[]
  } | null
  error: Error | null
}> {
  const { limit, page } = paging

  const params = {
    limit,
    page,
    q: query.keyword,
    query_by: query.field,
    sort_by: query.order,
  } as SearchParams<Record<string, any>>

  if (query.filter) {
    params.filter_by = query.filter
  }

  const { result } = await search.typesense.document.read({ name, params })

  paging.count = result && result.found > 0 ? result.found : 0
  paging.total = result && result.found > 0 ? Math.ceil(result.found / limit!) : 0
  paging.page = result && result.page ? result.page : 1

  const items = result && result.hits
    ? (result.hits.map((hit) => hit.document) as T[])
    : []

  return {
    result: {
      paging: {
        count: paging.count!,
        limit: paging.limit!,
        page: paging.page!,
        total: paging.total!,
      } as Paging,
      query,
      items,
    },
    error: null,
  }
}

export async function getById<T>(
  { name, id }: {
    name: string, id: string,
  },
): Promise<{
  result: T | null
  error: Error | null
}> {
  const { result, error } = await search.typesense.document.readById({ id, name })
  if (!result || error) {
    return { result: null, error }
  }

  return { result: result as T, error: null }
}

export async function group<T>(
  { name, query }: {
    name: string, query: Query
  },
): Promise<{
  result: {
    query: Query
    groups: { key: string[], count: number, items: T[] }[]
  } | null
  error: Error | null
}> {
  if (!query.group) {
    return {
      result: {
        query,
        groups: [] as { key: string[], count: number, items: T[] }[],
      },
      error: null,
    }
  }

  const params = {
    group_by: query.group.by,
  } as SearchParams<Record<string, any>>

  if (query.group.limit) {
    params.group_limit = query.group.limit
  }

  if (query.order) {
    params.sort_by = query.order
  }

  if (query.filter) {
    params.filter_by = query.filter
  }

  const { result, error } = await search.typesense.document.groupBy({ name, params })
  if (!result || error) {
    return {
      result: {
        query,
        groups: [] as { key: string[], count: number, items: T[] }[],
      },
      error: null,
    }
  }

  const groups = result && result.grouped_hits
    ? result.grouped_hits.map(({ group_key: key, found, hits }) => ({
      key,
      count: found,
      items: hits.map((hit) => hit.document) as T[],
    })) as { key: string[], count: number, items: T[] }[]
    : []

  return {
    result: { query, groups },
    error: null,
  }
}
