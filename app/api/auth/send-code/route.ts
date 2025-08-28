import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { generateVerificationCode, sendVerificationEmail } from '@/lib/email'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { email, type } = await request.json()

    if (!email || !type) {
      return NextResponse.json(
        { error: '邮箱和类型是必需的' },
        { status: 400 }
      )
    }

    if (!['register', 'reset'].includes(type)) {
      return NextResponse.json(
        { error: '无效的验证码类型' },
        { status: 400 }
      )
    }

    // 检查是否频繁发送
    const recentCode = await prisma.verificationCode.findFirst({
      where: {
        email,
        type,
        createdAt: {
          gte: new Date(Date.now() - 60 * 1000) // 1分钟内
        }
      }
    })

    if (recentCode) {
      return NextResponse.json(
        { error: '请稍后再试，验证码发送过于频繁' },
        { status: 429 }
      )
    }

    // 生成验证码
    const code = generateVerificationCode()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10分钟后过期

    // 保存验证码到数据库
    await prisma.verificationCode.create({
      data: {
        email,
        code,
        type,
        expiresAt
      }
    })

    // 发送邮件
    const emailSent = await sendVerificationEmail(email, code, type as 'register' | 'reset')

    if (!emailSent) {
      return NextResponse.json(
        { error: '邮件发送失败，请稍后重试' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: '验证码已发送到您的邮箱',
      expiresIn: '10分钟'
    })

  } catch (error) {
    console.error('发送验证码错误:', error)
    return NextResponse.json(
      { error: '发送验证码失败，请稍后重试' },
      { status: 500 }
    )
  }
}
