import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

function getJwtSecret() {
  const secret = process.env.JWT_SECRET
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET is missing or shorter than 32 characters')
  return secret
}

export function signToken(payload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '8h', algorithm: 'HS256' })
}

export function verifyToken(token) {
  return jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] })
}

export function getTokenFromRequest(request) {
  const auth = request.headers.get('authorization') || ''
  if (!auth.startsWith('Bearer ')) return null
  return auth.split(' ')[1]
}

export async function requireAuth(request) {
  const token = getTokenFromRequest(request)
  if (!token) return { error: 'No token provided', status: 401 }
  try {
    const decoded = verifyToken(token)
    if (decoded.role !== 'admin') return { error: 'Invalid token', status: 401 }
    return { user: decoded }
  } catch (err) {
    const msg = err.name === 'TokenExpiredError' ? 'Session expired' : 'Invalid token'
    return { error: msg, status: 401 }
  }
}

let hashedPassword = null

export async function getHashedAdminPassword() {
  if (!hashedPassword) {
    // No default password: if it is not configured, nobody can log in.
    if (!process.env.ADMIN_PASSWORD) throw new Error('ADMIN_PASSWORD is not set')
    hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12)
  }
  return hashedPassword
}

export async function verifyAdminCredentials(username, password) {
  if (!process.env.ADMIN_USERNAME) throw new Error('ADMIN_USERNAME is not set')
  // Always check the password, so response time does not reveal a valid username.
  const passwordOk = await bcrypt.compare(password, await getHashedAdminPassword())
  return passwordOk && username === process.env.ADMIN_USERNAME
}
