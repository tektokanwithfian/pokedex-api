import 'dotenv/config'

import { Client } from 'typesense'

import type { ConfigurationOptions } from 'typesense/lib/Typesense/Configuration.js'

if (!process.env.TYPESENSE_API_KEY || !process.env.TYPESENSE_HOST) {
  throw new Error('TYPESENSE_API_KEY and TYPESENSE_HOST must be set')
}

const {
  NODE_ENV, TYPESENSE_API_KEY, TYPESENSE_HOST, TYPESENSE_PORT,
} =
  process.env

const options = {
  nodes: [
    {
      host: TYPESENSE_HOST,
      port: TYPESENSE_PORT || 8108,
      protocol: 'http',
    },
  ],
  apiKey: TYPESENSE_API_KEY,
  connectionTimeoutSeconds: 10,
  logLevel: NODE_ENV === 'development' ? 'debug' : 'error',
} as ConfigurationOptions

export const typesense = new Client(options)

const client = {
  typesense,
}

export default client
