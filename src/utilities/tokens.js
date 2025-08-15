import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { sha256, randomId } from './crypto.js';
import { prisma } from '../db/prisma.js';

export function signAccessToken(user) {
  const payload = { sub: String(user.id), role: user.role, username: user.username };
  return jwt.sign(payload, env.accessSecret, { expiresIn: env.accessExp });
}

export async function issueRefreshToken(user, meta = {}) {
  const jti = randomId(16);
  const payload = { sub: String(user.id), jti, type: 'refresh' };
  const token = jwt.sign(payload, env.refreshSecret, { expiresIn: env.refreshExp });

  const decoded = jwt.decode(token);
  const expiresAt = new Date(decoded.exp * 1000);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash: sha256(token),
      jti,
      userAgent: meta.userAgent || null,
      ip: meta.ip || null,
      expiresAt,
    },
  });

  return token; // raw token returned to set as cookie
}

export async function rotateRefreshToken(oldToken, meta = {}) {
  const { valid, row, decoded } = await verifyStoredRefresh(oldToken);
  if (!valid) return { valid: false };

  // revoke the old token
  await prisma.refreshToken.update({
    where: { id: row.id },
    data: { revokedAt: new Date() },
  });

  const user = await prisma.user.findUnique({ where: { id: Number(decoded.sub) } });
  const newToken = await issueRefreshToken(user, meta);
  const access = signAccessToken(user);
  return { valid: true, access, refresh: newToken, user };
}

export async function verifyStoredRefresh(token) {
  try {
    const decoded = jwt.verify(token, env.refreshSecret);
    const hash = sha256(token);
    const row = await prisma.refreshToken.findFirst({
      where: { tokenHash: hash, revokedAt: null },
    });
    if (!row) return { valid: false };
    if (row.expiresAt < new Date()) return { valid: false };
    return { valid: true, row, decoded };
  } catch (e) {
    return { valid: false };
  }
}