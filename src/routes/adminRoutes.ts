import { Router } from "express";
import pool from "../config/database";

const router = Router();

router.get("/logs", async (req, res) => {

  const result = await pool.query(`
    SELECT *
    FROM request_logs
    ORDER BY created_at DESC
    LIMIT 50
  `);

  res.json(result.rows);

});

router.get("/errors", async (req, res) => {

  const result = await pool.query(`
    SELECT *
    FROM error_logs
    ORDER BY created_at DESC
    LIMIT 50
  `);

  res.json(result.rows);

});

export default router;