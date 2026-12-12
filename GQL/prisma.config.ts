import dotenvx from '@dotenvx/dotenvx';
import { defineConfig as definePostgresConfig, postgres17, postgresDriver } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

dotenvx.config({ ignore: ['MISSING_ENV_FILE'] });

export default definePrismaConfig({
  orm: definePostgresConfig({
    contract: { path: './prisma/contract.prisma', requiredCapabilities: [...postgres17, ...postgresDriver] },
    output: './__generated__/prisma',
    db: { connection: process.env['DATABASE_URL']! }
  })
});
