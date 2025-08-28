import nodemailer from 'nodemailer'

// 邮件配置 - 支持多种免费服务
function createTransporter() {
  const emailService = process.env.EMAIL_SERVICE || 'qq'
  
  if (emailService === 'qq') {
    // QQ邮箱配置（免费，需要授权码）
    // 根据QQ邮箱官方说明：smtp.qq.com，使用SSL，端口号465
    return nodemailer.createTransport({
      host: 'smtp.qq.com',
      port: 465,
      secure: true, // 使用SSL
      auth: {
        user: process.env.EMAIL_USER || 'your-qq@qq.com',
        pass: process.env.EMAIL_PASS || 'your-qq-auth-code' // QQ邮箱授权码，不是登录密码
      }
    })
  } else if (emailService === 'gmail') {
    // Gmail配置（免费，需要应用专用密码）
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-gmail-app-password'
      }
    })
  } else if (emailService === '163') {
    // 163邮箱配置（免费，需要授权码）
    return nodemailer.createTransport({
      host: 'smtp.163.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER || 'your-163@163.com',
        pass: process.env.EMAIL_PASS || 'your-163-auth-code'
      }
    })
  } else {
    // 默认使用QQ邮箱
    return nodemailer.createTransport({
      host: 'smtp.qq.com',
      port: 465,
      secure: true, // 使用SSL
      auth: {
        user: process.env.EMAIL_USER || 'your-qq@qq.com',
        pass: process.env.EMAIL_PASS || 'your-qq-auth-code'
      }
    })
  }
}

const transporter = createTransporter()

// 生成验证码
export function generateVerificationCode(): string {
  return Math.random().toString().slice(2, 4) // 2位数字
}

// 发送验证码邮件
export async function sendVerificationEmail(
  to: string, 
  code: string, 
  type: 'register' | 'reset'
): Promise<boolean> {
  try {
    const subject = type === 'register' 
      ? '认知匹配 - 邮箱验证码' 
      : '认知匹配 - 密码重置验证码'
    
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">认知匹配</h2>
        <p>您好！</p>
        <p>您的验证码是：</p>
        <div style="background: #f3f4f6; padding: 20px; text-align: center; margin: 20px 0;">
          <h1 style="color: #2563eb; font-size: 32px; margin: 0;">${code}</h1>
        </div>
        <p>验证码有效期为 10 分钟，请尽快使用。</p>
        <p style="color: #ef4444; font-weight: bold;">注意：验证码为2位数字</p>
        <p>如果这不是您的操作，请忽略此邮件。</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">
          此邮件由系统自动发送，请勿回复。
        </p>
      </div>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'noreply@cognitive-match.com',
      to,
      subject,
      html
    })

    return true
  } catch (error) {
    console.error('发送邮件失败:', error)
    return false
  }
}

// 发送欢迎邮件
export async function sendWelcomeEmail(to: string, name: string): Promise<boolean> {
  try {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">欢迎加入认知匹配！</h2>
        <p>亲爱的 ${name}，</p>
        <p>感谢您注册认知匹配！我们很高兴您能加入我们的社区。</p>
        <p>现在您可以：</p>
        <ul>
          <li>回答精心设计的问题，建立认知档案</li>
          <li>找到思维相似的同类</li>
          <li>建立深度连接，不再孤单</li>
        </ul>
        <p>开始您的认知匹配之旅吧！</p>
        <p>如有问题，请随时联系我们。</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">
          认知匹配团队
        </p>
      </div>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'noreply@cognitive-match.com',
      to,
      subject: '欢迎加入认知匹配！',
      html
    })

    return true
  } catch (error) {
    console.error('发送欢迎邮件失败:', error)
    return false
  }
}
