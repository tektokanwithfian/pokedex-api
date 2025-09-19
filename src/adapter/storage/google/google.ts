import 'dotenv/config'

import { Storage } from '@google-cloud/storage'

if (!process.env.GOOGLE_PROJECT_ID || !process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  throw new Error('GOOGLE_PROJECT_ID and GOOGLE_APPLICATION_CREDENTIALS must be set')
}

export const storage = new Storage({
  projectId: process.env.GOOGLE_PROJECT_ID,
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
})

const client = {
  storage,
}
export default client
