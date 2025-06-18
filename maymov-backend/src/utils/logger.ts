import winston from 'winston';

const enumerateErrorFormat = winston.format((info) => {
  if (info instanceof Error) {
    Object.assign(info, { message: info.stack });
  }
  return info;
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    enumerateErrorFormat(),
    winston.format.uncolorize(),
    winston.format.splat(),
    winston.format.printf(({ level, message, ...rest }) => {
      const meta = Object.keys(rest).length
        ? `\n  ${JSON.stringify(rest, null, 2).replace(/\n/g, '\n  ')}`
        : '';
      return `${level}: ${message}${meta}`;
    })    
  ),
  transports: [
    new winston.transports.Console({
      stderrLevels: ['error']
    })
  ]
});

export default logger;
