'use client'

import { useState } from 'react'

interface Question {
  id: string
  text: string
  category: string
  options: string[]
}

// 示例问题数据
const sampleQuestions: Question[] = [
  {
    id: '1',
    text: '你认为人生最重要的是什么？',
    category: '价值观',
    options: ['事业成功', '家庭幸福', '个人成长', '社会贡献', '追求真理']
  },
  {
    id: '2',
    text: '面对困难时，你通常会：',
    category: '思维方式',
    options: ['冷静分析，制定计划', '寻求他人帮助', '先尝试，再调整', '暂时逃避，等待时机', '相信直觉']
  },
  {
    id: '3',
    text: '你更喜欢哪种社交方式？',
    category: '社交偏好',
    options: ['深度一对一交流', '小组讨论', '大型聚会', '线上社交', '独处思考']
  },
  {
    id: '4',
    text: '对于新事物，你的态度是：',
    category: '开放性',
    options: ['非常好奇，积极尝试', '谨慎评估后决定', '跟随主流选择', '保持观望态度', '倾向于传统方式']
  },
  {
    id: '5',
    text: '你认为知识应该：',
    category: '学习方式',
    options: ['系统化学习', '实践中学', '讨论交流', '独立思考', '多元融合']
  }
]

export default function QuestionsPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [progress, setProgress] = useState(0)

  const currentQuestion = sampleQuestions[currentQuestionIndex]

  const handleAnswer = (option: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: option }
    setAnswers(newAnswers)
    
    // 计算进度
    const newProgress = ((Object.keys(newAnswers).length + 1) / sampleQuestions.length) * 100
    setProgress(newProgress)
    
    // 延迟到下一题，给用户反馈时间
    setTimeout(() => {
      if (currentQuestionIndex < sampleQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        // 所有问题回答完毕
        console.log('所有问题回答完毕:', newAnswers)
        // 这里可以跳转到结果页面或保存答案
      }
    }, 500)
  }

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const goToNext = () => {
    if (currentQuestionIndex < sampleQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* 头部 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">建立你的认知档案</h1>
          <p className="text-gray-600">回答这些问题，帮助我们找到与你思维相似的同类</p>
        </div>

        {/* 进度条 */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>问题 {currentQuestionIndex + 1} / {sampleQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* 问题卡片 */}
        <div className="card">
          {/* 问题分类 */}
          <div className="mb-4">
            <span className="inline-block bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded">
              {currentQuestion.category}
            </span>
          </div>

          {/* 问题文本 */}
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {currentQuestion.text}
          </h2>

          {/* 选项 */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                  answers[currentQuestion.id] === option
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="font-medium">{option}</span>
              </button>
            ))}
          </div>

          {/* 导航按钮 */}
          <div className="flex justify-between mt-8">
            <button
              onClick={goToPrevious}
              disabled={currentQuestionIndex === 0}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentQuestionIndex === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              上一题
            </button>
            
            <button
              onClick={goToNext}
              disabled={currentQuestionIndex === sampleQuestions.length - 1}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentQuestionIndex === sampleQuestions.length - 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              下一题
            </button>
          </div>
        </div>

        {/* 提示 */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>请根据你的真实想法选择，这将影响匹配的准确性</p>
          <p className="mt-1">你可以随时返回修改答案</p>
        </div>
      </div>
    </div>
  )
}
