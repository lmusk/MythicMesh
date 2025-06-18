import Joi from 'joi';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string()
      .valid('production', 'development', 'test')
      .required(),
    PORT: Joi.number().default(3000),
    MONGODB_URL: Joi.string().required().description('Mongo DB url'),
    REDIS_HOST: Joi.string().required().description('REDIS_HOST is required'),
    REDIS_PORT: Joi.string().required().description('REDIS_PORT is required'),
    JWT_SECRET: Joi.string().required().description('JWT secret key'),
    SESSION_SECRET: Joi.string().required().description('SESSION_SECRET secret key'),
    JWT_ACCESS_EXPIRATION_MINUTES: Joi.number()
      .default(30)
      .description('minutes after which access tokens expire'),
    JWT_REFRESH_EXPIRATION_DAYS: Joi.number()
      .default(30)
      .description('days after which refresh tokens expire'),
    JWT_RESET_PASSWORD_EXPIRATION_MINUTES: Joi.number()
      .default(10)
      .description('minutes after which reset password token expires'),
    JWT_VERIFY_EMAIL_EXPIRATION_MINUTES: Joi.number().default(10),
    SMS_VERIFY_OTP_EXPIRATION_MINUTES: Joi.number().default(5),
    MIGRATION_PASS: Joi.string().required().description('Migration Password is required!'),
    USER_CACHE_TTL: Joi.number().description('User cache TTL in milliseconds'),
    USER_EMAIL_CACHE_TTL: Joi.number().description('User email cache TTL in milliseconds'),
    LOGIN_ATTEMPT_TTL: Joi.number().description('Login attempt TTL in milliseconds'),
    LOCKOUT_TTL: Joi.number().description('Lockout TTL in milliseconds'),
  })
  .unknown();

const { value: envVars, error } = envVarsSchema
  .prefs({ errors: { label: 'key' } })
  .validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const config = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  mongoose: {
    url: envVars.MONGODB_URL,
    options: {
      useCreateIndex: true,
      useNewUrlParser: true,
      useUnifiedTopology: true
    }
  },
  redis: {
    host: envVars.REDIS_HOST,
    port: envVars.REDIS_PORT,
    userCacheTTL: envVars.USER_CACHE_TTL,
    userEmailCacheTTL: envVars.USER_EMAIL_CACHE_TTL,
    loginAttemptTTL: envVars.LOGIN_ATTEMPT_TTL,
    lockoutTTL: envVars.LOCKOUT_TTL
  },
  jwt: {
    secret: envVars.JWT_SECRET,
    accessExpirationMinutes: envVars.JWT_ACCESS_EXPIRATION_MINUTES,
    refreshExpirationDays: envVars.JWT_REFRESH_EXPIRATION_DAYS,
    resetPasswordExpirationMinutes:
      envVars.JWT_RESET_PASSWORD_EXPIRATION_MINUTES,
    verifyEmailExpirationMinutes: envVars.JWT_VERIFY_EMAIL_EXPIRATION_MINUTES,
    verifyOtpExpirationMinutes: envVars.SMS_VERIFY_OTP_EXPIRATION_MINUTES
  },
  session_secret: envVars.SESSION_SECRET,
  migration: {
    pass: envVars.MIGRATION_PASS
  }
};

export default config;
