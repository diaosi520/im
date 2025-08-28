'use client'

import { useState } from 'react'

interface MatchedUser {
  id: string
  name: string
  avatar: string
  bio: string
  matchScore: number
  commonAnswers: number
  contactInfo: {
    wechat?: string
    qq?: string
    phone?: string
    email?: string
  }
}

// 示例匹配用户数据
const sampleMatches: MatchedUser[] = [
  {
    id: '1',
    name: '张小明',
    avatar: 'https://via.placeholder.com/60x60/3B82F6/FFFFFF?text=张',
    bio: '热爱思考，喜欢深度交流，追求真理和智慧',
    matchScore: 95,
    commonAnswers: 4,
    contactInfo: {
      wechat: 'zhangxiaoming123',
      qq: '123456789'
    }
  },
  {
    id: '2',
    name: '李思思',
    avatar: 'https://via.placeholder.com/60x60/10B981/FFFFFF?text=李',
    bio: '理性主义者，相信逻辑和科学，喜欢探索未知',
    matchScore: 88,
    commonAnswers: 3,
    contactInfo: {
      wechat: 'lisisi_thinker',
      email: 'lisisi@example.com'
    }
  },
  {
    id: '3',
    name: '王哲学',
    avatar: 'https://via.placeholder.com/60x60/F59E0B/FFFFFF?text=王',
    bio: '哲学爱好者，关注人生意义，喜欢深度对话',
    matchScore: 82,
    commonAnswers: 3,
    contactInfo: {
      qq: '987654321',
      phone: '138****8888'
    }
  }
]

export default function MatchesPage() {
  const [selectedUser, setSelectedUser] = useState<MatchedUser | null>(null)
  const [showContactModal, setShowContactModal] = useState(false)

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-blue-600 bg-blue-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-gray-600 bg-gray-100'
  }

  const handleViewContact = (user: MatchedUser) => {
    setSelectedUser(user)
    setShowContactModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 头部 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">找到你的同类</h1>
          <p className="text-gray-600">基于你的答案，我们找到了这些思维相似的用户</p>
        </div>

        {/* 匹配统计 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary-600">{sampleMatches.length}</div>
            <div className="text-gray-600">匹配用户</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600">
              {Math.round(sampleMatches.reduce((sum, user) => sum + user.matchScore, 0) / sampleMatches.length)}
            </div>
            <div className="text-gray-600">平均匹配度</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-blue-600">
              {sampleMatches.reduce((sum, user) => sum + user.commonAnswers, 0)}
            </div>
            <div className="text-gray-600">共同答案</div>
          </div>
        </div>

        {/* 匹配用户列表 */}
        <div className="space-y-6">
          {sampleMatches.map((user) => (
            <div key={user.id} className="card">
              <div className="flex items-start space-x-4">
                {/* 头像 */}
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-16 h-16 rounded-full"
                />
                
                {/* 用户信息 */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(user.matchScore)}`}>
                      匹配度 {user.matchScore}%
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{user.bio}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>共同答案: {user.commonAnswers} 个</span>
                    <span>•</span>
                    <span>价值观相似</span>
                    <span>•</span>
                    <span>思维方式接近</span>
                  </div>
                </div>
                
                {/* 操作按钮 */}
                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => handleViewContact(user)}
                    className="btn-primary whitespace-nowrap"
                  >
                    查看联系方式
                  </button>
                  <button className="btn-secondary whitespace-nowrap">
                    发送消息
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 提示信息 */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>这些用户与你在多个维度上都有很高的相似度</p>
          <p className="mt-1">建议先通过联系方式建立初步交流，了解彼此的更多细节</p>
        </div>
      </div>

      {/* 联系方式模态框 */}
      {showContactModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedUser.name} 的联系方式
              </h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-3">
              {selectedUser.contactInfo.wechat && (
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600">微信:</span>
                  <span className="font-medium">{selectedUser.contactInfo.wechat}</span>
                </div>
              )}
              {selectedUser.contactInfo.qq && (
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600">QQ:</span>
                  <span className="font-medium">{selectedUser.contactInfo.qq}</span>
                </div>
              )}
              {selectedUser.contactInfo.phone && (
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600">电话:</span>
                  <span className="font-medium">{selectedUser.contactInfo.phone}</span>
                </div>
              )}
              {selectedUser.contactInfo.email && (
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600">邮箱:</span>
                  <span className="font-medium">{selectedUser.contactInfo.email}</span>
                </div>
              )}
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowContactModal(false)}
                className="btn-secondary"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
