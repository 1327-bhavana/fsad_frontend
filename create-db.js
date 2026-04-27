const { Client } = require('pg');

const client = new Client({
  user: 'postgres',
  password: '12345',
  host: 'localhost',
  port: 5432,
  database: 'postgres' // Connect to default database
});

async function createDb() {
  try {
    await client.connect();
    const res = await client.query("SELECT datname FROM pg_catalog.pg_database WHERE datname = 'peer_review_db'");
    if (res.rowCount === 0) {
      await client.query("CREATE DATABASE peer_review_db");
      console.log("Database peer_review_db created successfully!");
    } else {
      console.log("Database peer_review_db already exists!");
    }
  } catch (err) {
    console.error("Error creating database:", err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

createDb();
