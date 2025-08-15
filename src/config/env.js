import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT || 4000),
  clientOrigin: process.env.CLIENT_ORIGIN,
  accessSecret: process.env.ACCESS_TOKEN_SECRET,
  refreshSecret: process.env.REFRESH_TOKEN_SECRET,
  accessExp: process.env.ACCESS_TOKEN_EXP || '15m',
  refreshExp: process.env.REFRESH_TOKEN_EXP || '7d',
  cookieName: process.env.COOKIE_NAME || 'refresh_token',
  nodeEnv: process.env.NODE_ENV || 'development',
};