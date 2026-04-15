import { PrismaConfig } from '@prisma/config-generator'

const config: PrismaConfig = {
  schema: './schema.prisma',
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  }
}

export default config
