import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool({
  host: process.env.PLSQL_HOST,
  database: process.env.PLSQL_DATABASE,
  user: process.env.PLSQL_USERNAME,
  password: process.env.PLSQL_PASSWORD,
  ssl: {
  rejectUnauthorized: false,
},
});

pool.connect().then(() => {
  console.log("PostgreSQL Connected");
})
.catch((err) => {
    console.error('PostgreSQL pool error:', err.message);
})

export default pool;