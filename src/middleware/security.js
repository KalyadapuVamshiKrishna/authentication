import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from '../config/env.js';

export const applySecurity = (app) => {
  app.use(helmet());
  app.use(cookieParser());
  app.use(cors({
    origin: env.clientOrigin,
    credentials: true,
  }));
};