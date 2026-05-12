import { Request, Response, NextFunction } from "express";
import logger from "../config/logger";
import pool from "../config/database";

export const errorHandler = async ( err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error('Application Error', {
        message: err.message,
        stack: err.stack,
        endpoint: req.originalUrl,
        method: req.method
    });

    try{
        await pool.query(
            `
            INSERT INTO error_logs(
                error_name,
                error_message,
                stack_trace,
                endpoint,
                method,
                ip_address
            )
                VALUES($1, $2, $3, $4, $5, $6)
            `,
            [
              err.name,
              err.message,
              err.stack,
              req.originalUrl,
              req.method,
              req.ip || "unknown"
            ]
        );
    }
    catch(dbErr){
        logger.error("Error log DB insert failed"), {
            error: (dbErr as Error).message
        }
        
        res.status(500).json({
            success: false,
            error: err.message
        })
    }
}