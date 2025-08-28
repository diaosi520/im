'use client'

import { useState } from 'react'

interface UserProfile {
  name: string
  email: string
  bio: string
  avatar: string
}

interface ContactInfo {
  wechat: string
  qq: string
  phone: string
  email: string
  other: string
  isPublic: boolean
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    name: '张小明',
    email: 'zhangxiaoming@example.com',
    bio: '热爱思考，喜欢深度交流，追求真理和智慧。相信通过理性思考和真诚交流，可以找到志同道合的朋友。',
    avatar: 'https://via.placeholder.com/120x120/3B82F6/FFFFFF?text=张'
  })

  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    wechat: 'zhangxiaoming123',
    qq: '123456789',
    phone: '138****8888',
    email: 'zhangxiaoming@example.com',
    other: '',
    isPublic: true
  })

  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [isEditingContact, setIsEditingContact] = useState(false)

  const handleProfileSave = () => {
    // 这里应该调用 API 保存数据
    console.log('保存个人资料:', profile)
    setIsEditingProfile(false)
  }

  const handleContactSave = () => {
    // 这里应该调用 API 保存数据
    console.log('保存联系方式:', contactInfo)
    setIsEditingContact(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 头部 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">个人资料</h1>
          <p className="text-gray-600">管理你的个人信息和联系方式</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：头像和基本信息 */}
          <div className="lg:col-span-1">
            <div className="card text-center">
              <div className="mb-4">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <button className="text-primary-600 hover:text-primary-700 text-sm">
                  更换头像
                </button>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{profile.name}</h2>
              <p className="text-gray-600 text-sm mb-4">{profile.email}</p>
              
              <div className="text-left space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">注册时间:</span>
                  <span>2024年1月</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">回答问题:</span>
                  <span>25个</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">匹配用户:</span>
                  <span>8个</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：详细信息和联系方式 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 个人资料 */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">个人资料</h3>
                <button
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="text-primary-600 hover:text-primary-700 text-sm"
                >
                  {isEditingProfile ? '取消' : '编辑'}
                </button>
              </div>

              {isEditingProfile ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      姓名
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      个人简介
                    </label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="input-field"
                      rows={4}
                    />
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => setIsEditingProfile(false)}
                      className="btn-secondary"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleProfileSave}
                      className="btn-primary"
                    >
                      保存
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-500">姓名</span>
                    <p className="text-gray-900">{profile.name}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">个人简介</span>
                    <p className="text-gray-900">{profile.bio}</p>
                  </div>
                </div>
              )}
            </div>

            {/* 联系方式 */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">联系方式</h3>
                <div className="flex items-center space-x-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={contactInfo.isPublic}
                      onChange={(e) => setContactInfo({ ...contactInfo, isPublic: e.target.checked })}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-600">公开联系方式</span>
                  </label>
                  <button
                    onClick={() => setIsEditingContact(!isEditingContact)}
                    className="text-primary-600 hover:text-primary-700 text-sm"
                  >
                    {isEditingContact ? '取消' : '编辑'}
                  </button>
                </div>
              </div>

              {isEditingContact ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        微信
                      </label>
                      <input
                        type="text"
                        value={contactInfo.wechat}
                        onChange={(e) => setContactInfo({ ...contactInfo, wechat: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        QQ
                      </label>
                      <input
                        type="text"
                        value={contactInfo.qq}
                        onChange={(e) => setContactInfo({ ...contactInfo, qq: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        手机号
                      </label>
                      <input
                        type="text"
                        value={contactInfo.phone}
                        onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        邮箱
                      </label>
                      <input
                        type="email"
                        value={contactInfo.email}
                        onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      其他联系方式
                    </label>
                    <input
                      type="text"
                      value={contactInfo.other}
                      onChange={(e) => setContactInfo({ ...contactInfo, other: e.target.value })}
                      className="input-field"
                      placeholder="如：微博、知乎等"
                    />
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => setIsEditingContact(false)}
                      className="btn-secondary"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleContactSave}
                      className="btn-primary"
                    >
                      保存
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500">微信</span>
                    <p className="text-gray-900">{contactInfo.wechat}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">QQ</span>
                    <p className="text-gray-900">{contactInfo.qq}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">手机号</span>
                    <p className="text-gray-900">{contactInfo.phone}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">邮箱</span>
                    <p className="text-gray-900">{contactInfo.email}</p>
                  </div>
                  {contactInfo.other && (
                    <div className="md:col-span-2">
                      <span className="text-sm text-gray-500">其他</span>
                      <p className="text-gray-900">{contactInfo.other}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 隐私设置 */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">隐私设置</h3>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" defaultChecked />
                  <span className="text-sm text-gray-700">允许其他用户查看我的个人资料</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" defaultChecked />
                  <span className="text-sm text-gray-700">允许其他用户查看我的联系方式</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <span className="text-sm text-gray-700">接收匹配通知</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
