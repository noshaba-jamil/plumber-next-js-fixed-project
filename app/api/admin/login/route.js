import { NextResponse } from 'next/server'
import { signToken, verifyAdminCredentials } from '@/lib/auth'
import { getClientIp, isRateLimited } from '@/lib/rateLimit'

export async function POST(request) {
  if (isRateLimited(`login:${getClientIp(request)}`, { max: 10, windowMs: 15 * 60 * 1000 })) {
    return NextResponse.json({ message: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 })
  }

  try {
    const { username, password } = await request.json()
    if (typeof username !== 'string' || typeof password !== 'string' || !username || !password)
      return NextResponse.json({ message: 'Username and password required' }, { status: 400 })

    if (!(await verifyAdminCredentials(username, password)))
      return NextResponse.json({ message: 'Invalid username or password' }, { status: 401 })

    const token = signToken({ username, role: 'admin' })
    return NextResponse.json({ success: true, token, user: { username, role: 'admin' } })
  } catch (err) {
    console.error('/api/admin/login error:', err.message)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}
