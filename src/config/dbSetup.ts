import pool from './database';

const setup = async (): Promise<void> => {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS logs (
        id SERIAL PRIMARY KEY,
        method VARCHAR(10),
        endpoint TEXT,
        status_code INT,
        response_time INT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS request_logs (
        id SERIAL PRIMARY KEY,
        method VARCHAR(10) NOT NULL,
        endpoint TEXT NOT NULL,
        status_code INT,
        response_time INT,
        ip_address VARCHAR(45),
        user_agent TEXT,
        log_level VARCHAR(10) DEFAULT 'info',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS error_logs (
        id SERIAL PRIMARY KEY,
        error_name VARCHAR(100),
        error_message TEXT,
        stack_trace TEXT,
        endpoint TEXT,
        method VARCHAR(10),
        ip_address VARCHAR(45),
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log('Tables created successfully');
  } catch (err) {
    console.error('DB setup failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
};

setup();