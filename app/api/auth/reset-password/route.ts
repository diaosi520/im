import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { email, verificationCode, newPassword } = await request.json()

    if (!email || !verificationCode || !newPassword) {
      return NextResponse.json(
        { error: '所有字段都是必需的' },
        { status: 400 }
      )
    }

    // 验证验证码
    const validCode = await prisma.verificationCode.findFirst({
      where: {
        email,
        code: verificationCode,
        type: 'reset',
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

    // 查找用户
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 400 }
      )
    }

    // 加密新密码
    const hashedPassword = await bcrypt.hash(newPassword, 12)

    // 更新密码
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    })

    // 删除已使用的验证码
    await prisma.verificationCode.delete({
      where: { id: validCode.id }
    })

    return NextResponse.json({
      message: '密码重置成功'
    })

  } catch (error) {
    console.error('密码重置错误:', error)
    return NextResponse.json(
      { error: '密码重置失败，请稍后重试' },
      { status: 500 }
    )
  }
}
