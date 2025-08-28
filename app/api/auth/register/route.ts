import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, verificationCode } = await request.json()

    // 验证输入
    if (!email || !password || !verificationCode) {
      return NextResponse.json(
        { error: '邮箱、密码和验证码都是必需的' },
        { status: 400 }
      )
    }

    // 验证验证码
    const validCode = await prisma.verificationCode.findFirst({
      where: {
        email,
        code: verificationCode,
        type: 'register',
        expiresAt: {
          gt: new Date()
        }
      }
    })

    if (!validCode) {
      return NextResponse.json(
        { error: '验证码无效或已过期' },
        { status: 400 }
      )
    }

    // 检查用户是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: '该邮箱已被注册' },
        { status: 400 }
      )
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 12)

    // 创建用户
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || email.split('@')[0]
      }
    })

    // 删除已使用的验证码
    await prisma.verificationCode.delete({
      where: { id: validCode.id }
    })

    // 发送欢迎邮件
    try {
      await import('@/lib/email').then(({ sendWelcomeEmail }) => 
        sendWelcomeEmail(email, user.name || '用户')
      )
    } catch (error) {
      console.log('欢迎邮件发送失败，但不影响注册')
    }

    // 返回用户信息（不包含密码）
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      message: '注册成功',
      user: userWithoutPassword
    })

  } catch (error) {
    console.error('注册错误:', error)
    return NextResponse.json(
      { error: '注册失败，请稍后重试' },
      { status: 500 }
    )
  }
}
