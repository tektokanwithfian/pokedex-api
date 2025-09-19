import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient()

const client = {
  prisma,
}

export default client