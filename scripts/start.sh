#!/usr/bin/sh
echo 'Setting up prisma...'

npx prisma migrate dev --name init

pnpm run dev

