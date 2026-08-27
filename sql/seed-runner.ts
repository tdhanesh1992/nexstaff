import fs from 'fs';
import path from 'path';
import { Pool } from 'pg';

async function runSeed() {
  const dbUrl = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/employee_db';
  console.log('Connecting to PostgreSQL database:', dbUrl);

  const pool = new Pool({
    connectionString: dbUrl,
    ssl: dbUrl.includes('sslmode=require') ? { rejectUnauthorized: false } : false,
  });

  try {
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
    const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf-8');

    console.log('Executing schema.sql DDL...');
    await pool.query(schemaSql);
    console.log('Schema created successfully.');

    console.log('Executing seed.sql DML...');
    await pool.query(seedSql);
    console.log('Database seeded successfully with initial dataset!');

  } catch (err) {
    console.error('Error running SQL seed:', err);
  } finally {
    await pool.end();
  }
}

runSeed();
