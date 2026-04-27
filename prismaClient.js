require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const url = new URL(process.env.DATABASE_URL);

const pool = new Pool({
  user: url.username,
  password: String(url.password),
  host: url.hostname,
  port: parseInt(url.port, 10),
  database: url.pathname.slice(1)
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

module.exports = prisma;
