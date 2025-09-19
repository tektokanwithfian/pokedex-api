export interface Paging {
  count?: number
  limit?: number
  page?: number
  total?: number
}

export interface Query {
  facet?: {
    by?: string
    query?: string
    limit?: number
  }
  field?: string
  filter?: string
  keyword?: string
  group?: {
    by?: string
    limit?: number
  }
  order?: string
}

export interface Params {
  name: string
  paging: Paging
  query: Query
}