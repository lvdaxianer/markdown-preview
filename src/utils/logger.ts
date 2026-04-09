/**
 * Logger utility for consistent logging across the application
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

/**
 * Log levels
 */
type LogLevel = 'debug' | 'info' | 'warn' | 'error'

/**
 * Simple logger with prefix support
 */
class Logger {
  private prefix: string

  /**
   * Create a logger with prefix
   *
   * @param prefix - Log prefix (e.g., '[api]', '[Cache]')
   */
  constructor(prefix: string) {
    this.prefix = prefix
  }

  /**
   * Format log message with prefix
   */
  private format(level: LogLevel, message: string, data?: unknown): string {
    const timestamp = new Date().toISOString()
    let formatted = `${timestamp} ${level.toUpperCase()} ${this.prefix} ${message}`
    if (data !== undefined) {
      formatted += ` ${JSON.stringify(data)}`
    }
    return formatted
  }

  /**
   * Debug level log
   */
  debug(message: string, data?: unknown): void {
    console.debug(this.format('debug', message, data))
  }

  /**
   * Info level log
   */
  info(message: string, data?: unknown): void {
    console.info(this.format('info', message, data))
  }

  /**
   * Warn level log
   */
  warn(message: string, data?: unknown): void {
    console.warn(this.format('warn', message, data))
  }

  /**
   * Error level log
   */
  error(message: string, data?: unknown): void {
    console.error(this.format('error', message, data))
  }

  /**
   * Create a child logger with additional prefix
   */
  child(additionalPrefix: string): Logger {
    return new Logger(`${this.prefix} ${additionalPrefix}`)
  }
}

/**
 * Create a logger instance
 *
 * @param prefix - Log prefix
 * @returns Logger instance
 */
export function createLogger(prefix: string): Logger {
  return new Logger(prefix)
}

// Pre-configured loggers for common modules
export const apiLogger = createLogger('[api]')
export const cacheLogger = createLogger('[Cache]')
export const docLogger = createLogger('[Document]')
