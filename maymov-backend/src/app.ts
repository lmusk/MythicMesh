import cors from 'cors';
import helmet from 'helmet';
import express, { NextFunction, Request, Response } from 'express';
import passport from 'passport';
import compression from 'compression';
import useragent from 'express-useragent';
import bodyParser from "body-parser";
import session from 'express-session';
import mongoSanitize from 'express-mongo-sanitize';
import config from './config/config';
import {
  successHandler,
  errorHandler as morganErrorHandler
} from './config/morgan';
import { jwtStrategy } from './config/passport';

import { authLimiter } from './middlewares/ratelimiter';
import { errorConverter, errorHandler } from './middlewares/error';

import v1_routes from './routes/v1';
import v2_routes from './routes/v2';
import hookRoutes from './routes/hooks';
import redisClient from './cache/index';
import { DIR } from './conf';
import ApiError from './utils/apierror';
import httpStatus from 'http-status/lib';
import { whitelist } from './config/domain.whitelists';
import { verifyOrigin } from './middlewares/verifyOrigin';

const RedisStore = require('connect-redis')(session);
const app = express();

app.use(successHandler);
app.use(morganErrorHandler);

app.set('trust proxy', 1);
app.disable('x-powered-by');


app.use(
  session({
    secret: config.session_secret,
    name: 'sid',
    store: new RedisStore({
      client: redisClient,
      prefix: 'sess:',
      ttl: 24 * 60 * 60,
    }),
    cookie: {
      httpOnly: true,
      secure: config.env === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    },
    resave: false,
    saveUninitialized: false,
  })
);

app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(mongoSanitize());
app.use(useragent.express());

// gzip compression
app.use(compression());
app.use(bodyParser.json({ limit: '0.5mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// enable cors
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST'],
  credentials: true,
}));

// jwt authentication
app.use(passport.initialize());
passport.use('jwt', jwtStrategy);

// limit repeated failed requests to auth endpoints
if (config.env === 'production') {
  app.use('/v1/auth', authLimiter);
  app.use('/v1', verifyOrigin('admin'));
  app.use('/v2', verifyOrigin('user'));
}

// v1 api routes
// app.use('/api/v1', protect_middleware, v1_routes);
app.use('/api/v1', v1_routes);
app.use('/api/v2', v2_routes);

// api hooks routes
app.use('/webhook', hookRoutes);

app.use(express.static(`${DIR}/client/upload`));

// send back a 404 error for any unknown api request
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new ApiError(httpStatus.NOT_FOUND, 'Not found'));
});

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

// module.exports = app;
export { app };
