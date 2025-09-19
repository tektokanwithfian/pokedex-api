import { z } from 'zod'

export const schema = z.object({
  key: z.string(),
  type: z.string().optional(),
})

export type Schema = z.infer<typeof schema>