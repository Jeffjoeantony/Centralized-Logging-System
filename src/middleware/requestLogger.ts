import { Request, Response, NextFunction } from "express";
import logger from "../config/logger";
import { LogModel } from "../models/LogModel";

const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  const startTime = Date.now();
  res.on("finish", async () => {
    const responseTime = Date.now() - startTime;
    const statusCode = res.statusCode;
    const logLevel =
      statusCode >= 500? "error" : statusCode >= 400? "warn" : "info";

    const ipAddress =
      (req.headers["x-forwarded-for"] as string) ?. split(",")[0] ?. trim() || req.ip || "unknown";
      
    const userAgent = req.headers["user-agent"] || "unknown";

    logger.log({
      level: logLevel,
      message: `${req.method} ${req.originalUrl}`,
      statusCode,
      responseTime,
      ipAddress,
    });

    try {
      await Promise.all([
        LogModel.insertLog(
          req.method,
          req.originalUrl,
          statusCode,
          responseTime
        ),
        LogModel.insertRequestLog(
          req.method,
          req.originalUrl,
          statusCode,
          responseTime,
          ipAddress,
          userAgent,
          logLevel
        )
      ]);

    } catch (err) {

      logger.error("DB insert failed");
    }
  });

  next();
};

export default requestLogger;