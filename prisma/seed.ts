import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10)

  const tenant = await prisma.tenant.create({
    data: {
      name: 'Tenant Demo'
    }
  })

  await prisma.user.create({
    data: {
      email: 'admin@test.com',
      name: 'Admin User',
      password: hashedPassword,
      telephone: '8888-8888',
      role: 'ADMIN',
      tenantId: tenant.id
    }
  })

  console.log('🌱 Seed ejecutado correctamente')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })