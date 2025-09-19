import { z } from 'zod'

export const schema = z.object({
  query: z.object({
    facet: z.object({
      by: z.string(),
      query: z.string(),
      limit: z.number().int().positive(),
    }).strict(),

    field: z.string(),
    filter: z.string(),
    keyword: z.string(),

    group: z.object({
      by: z.string(),
      limit: z.number().int().positive(),
    }).strict(),

    order: z.string(),
  }).strict(),

  paging: z.object({
    count: z.number().int().positive(),
    limit: z.number().int().positive(),
    page: z.number().int().positive(),
    total: z.number().int().positive(),
  }).strict(),
})

export type SearchRequest = z.infer<typeof schema>