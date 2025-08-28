'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    verificationCode: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      if (!isLogin && formData.password !== formData.confirmPassword) {
        setMessage('两次输入的密码不一致')
        return
      }

      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: formData.name
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        // 这里可以重定向到问题页面或保存 token
        if (data.token) {
          localStorage.setItem('token', data.token)
          localStorage.setItem('user', JSON.stringify(data.user))
        }
      } else {
        setMessage(data.error)
      }
    } catch (error) {
      setMessage('网络错误，请稍后重试')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }

  const sendVerificationCode = async () => {
    if (!formData.email) {
      setMessage('请先输入邮箱地址')
      return
    }

    try {
      const response = await fetch('/api/auth/send-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          type: showForgotPassword ? 'reset' : 'register'
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        setCountdown(60)
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer)
              return 0
            }
            return prev - 1
          })
        }, 1000)
      } else {
        setMessage(data.error)
      }
    } catch (error) {
      setMessage('网络错误，请稍后重试')
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.email || !formData.verificationCode || !formData.password) {
      setMessage('请填写所有字段')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          verificationCode: formData.verificationCode,
          newPassword: formData.password
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        setShowForgotPassword(false)
        setFormData({ ...formData, password: '', verificationCode: '' })
      } else {
        setMessage(data.error)
      }
    } catch (error) {
      setMessage('网络错误，请稍后重试')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-blue-100">
      <div className="max-w-md w-full mx-4">
        {/* Logo 和标题 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-700 mb-2">认知匹配</h1>
          <p className="text-gray-600">找到思维相似的同类，建立深度连接</p>
        </div>

        {/* 登录/注册表单 */}
        <div className="card">
          {/* 切换按钮 */}
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                isLogin
                  ? 'bg-white text-primary-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                !isLogin
                  ? 'bg-white text-primary-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              注册
            </button>
          </div>

          {/* 表单 */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  姓名
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="请输入姓名"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                邮箱地址
              </label>
              <div className="flex space-x-2">
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-field flex-1"
                  placeholder="请输入邮箱地址"
                  required
                />
                <button
                  type="button"
                  onClick={sendVerificationCode}
                  disabled={countdown > 0}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    countdown > 0
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-primary-600 hover:bg-primary-700 text-white'
                  }`}
                >
                  {countdown > 0 ? `${countdown}s` : '发送验证码'}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="verificationCode" className="block text-sm font-medium text-gray-700 mb-1">
                  验证码
                </label>
                                 <input
                   type="text"
                   id="verificationCode"
                   value={formData.verificationCode}
                   onChange={handleInputChange}
                   className="input-field"
                   placeholder="请输入2位验证码"
                   maxLength={2}
                   required
                 />
              </div>
            )}

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                密码
              </label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={handleInputChange}
                className="input-field"
                placeholder="请输入密码"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  确认密码
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="请再次输入密码"
                  required
                />
              </div>
            )}

            {message && (
              <div className={`p-3 rounded-lg text-sm ${
                message.includes('成功') 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {message}
              </div>
            )}

            <button 
              type="submit" 
              className="btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? '处理中...' : (isLogin ? '登录' : '注册')}
            </button>
          </form>

          {/* 其他选项 */}
          <div className="mt-6 text-center space-y-2">
            {isLogin ? (
              <>
                <p className="text-sm text-gray-600">
                  还没有账号？{' '}
                  <button
                    onClick={() => setIsLogin(false)}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    立即注册
                  </button>
                </p>
                <p className="text-sm text-gray-600">
                  <button
                    onClick={() => setShowForgotPassword(true)}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    忘记密码？
                  </button>
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-600">
                已有账号？{' '}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  立即登录
                </button>
              </p>
            )}
          </div>
        </div>

        {/* 功能介绍 */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>通过回答精心设计的问题，找到与你思维模式相似的同类</p>
          <p className="mt-1">建立真正的深度连接，不再孤单</p>
        </div>
      </div>

      {/* 忘记密码模态框 */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">重置密码</h3>
              <button
                onClick={() => setShowForgotPassword(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label htmlFor="resetEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  邮箱地址
                </label>
                <div className="flex space-x-2">
                  <input
                    type="email"
                    id="resetEmail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field flex-1"
                    placeholder="请输入邮箱地址"
                    required
                  />
                  <button
                    type="button"
                    onClick={sendVerificationCode}
                    disabled={countdown > 0}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      countdown > 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-primary-600 hover:bg-primary-700 text-white'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '发送验证码'}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="resetCode" className="block text-sm font-medium text-gray-700 mb-1">
                  验证码
                </label>
                                 <input
                   type="text"
                   id="resetCode"
                   value={formData.verificationCode}
                   onChange={(e) => setFormData({ ...formData, verificationCode: e.target.value })}
                   className="input-field"
                   placeholder="请输入2位验证码"
                   maxLength={2}
                   required
                 />
              </div>

              <div>
                <label htmlFor="resetPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  新密码
                </label>
                <input
                  type="password"
                  id="resetPassword"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="input-field"
                  placeholder="请输入新密码"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={isLoading}
              >
                {isLoading ? '处理中...' : '重置密码'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
