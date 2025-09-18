import { createLogger, format, transports, Logger as WinstonLogger } from 'winston';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

const _fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(_fileName);

const logDir = path.join(__dirname, '../logs');
const logFile = path.join(logDir, 'test-execution.log');

// verifying log directory exists
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// overwrite log file each run
if (fs.existsSync(logFile)) {
  fs.unlinkSync(logFile);
}

export const logger: WinstonLogger = createLogger({
  level: 'info',
  format: format.combine(
  format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  format.printf(info => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`)
  ),
  transports: [
  new transports.File({ filename: logFile }),
  new transports.Console()
  ],
});
 