# Database

PostgreSQL is configured in `docker-compose.yml`. Start a local instance with `docker compose up -d db`. The connection string in `.env.example` matches this instance. Copy the file to `.env` to use it with Prisma.

The initial [Prisma schema](../server/prisma/schema.prisma) declares the PostgreSQL datasource. The [README](../README.md#-core-database-models) describes the planned data models. Add models before creating the first migration. The seed script is a placeholder for development data.

To validate the schema from the project root, run `npm run db:validate --workspace server`.
