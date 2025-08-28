import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('开始插入示例数据...')

  // 创建示例问题
  const questions = await Promise.all([
    prisma.question.create({
      data: {
        text: '你认为人生最重要的是什么？',
        category: '价值观',
        options: JSON.stringify(['事业成功', '家庭幸福', '个人成长', '社会贡献', '追求真理']),
        weight: 5
      }
    }),
    prisma.question.create({
      data: {
        text: '面对困难时，你通常会：',
        category: '思维方式',
        options: JSON.stringify(['冷静分析，制定计划', '寻求他人帮助', '先尝试，再调整', '暂时逃避，等待时机', '相信直觉']),
        weight: 4
      }
    }),
    prisma.question.create({
      data: {
        text: '你更喜欢哪种社交方式？',
        category: '社交偏好',
        options: JSON.stringify(['深度一对一交流', '小组讨论', '大型聚会', '线上社交', '独处思考']),
        weight: 3
      }
    }),
    prisma.question.create({
      data: {
        text: '对于新事物，你的态度是：',
        category: '开放性',
        options: JSON.stringify(['非常好奇，积极尝试', '谨慎评估后决定', '跟随主流选择', '保持观望态度', '倾向于传统方式']),
        weight: 4
      }
    }),
    prisma.question.create({
      data: {
        text: '你认为知识应该：',
        category: '学习方式',
        options: JSON.stringify(['系统化学习', '实践中学', '讨论交流', '独立思考', '多元融合']),
        weight: 3
      }
    })
  ])

  console.log(`创建了 ${questions.length} 个问题`)

  // 创建示例用户
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'zhangxiaoming@example.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/vHhH8mG', // 密码: 123456
        name: '张小明',
        bio: '热爱思考，喜欢深度交流，追求真理和智慧'
      }
    }),
    prisma.user.create({
      data: {
        email: 'lisisi@example.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/vHhH8mG', // 密码: 123456
        name: '李思思',
        bio: '理性主义者，相信逻辑和科学，喜欢探索未知'
      }
    }),
    prisma.user.create({
      data: {
        email: 'wangzhexue@example.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/vHhH8mG', // 密码: 123456
        name: '王哲学',
        bio: '哲学爱好者，关注人生意义，喜欢深度对话'
      }
    })
  ])

  console.log(`创建了 ${users.length} 个用户`)

  // 创建联系方式
  const contacts = await Promise.all([
    prisma.contactInfo.create({
      data: {
        userId: users[0].id,
        wechat: 'zhangxiaoming123',
        qq: '123456789',
        phone: '138****8888',
        email: 'zhangxiaoming@example.com',
        isPublic: true
      }
    }),
    prisma.contactInfo.create({
      data: {
        userId: users[1].id,
        wechat: 'lisisi_thinker',
        email: 'lisisi@example.com',
        isPublic: true
      }
    }),
    prisma.contactInfo.create({
      data: {
        userId: users[2].id,
        qq: '987654321',
        phone: '139****9999',
        isPublic: true
      }
    })
  ])

  console.log(`创建了 ${contacts.length} 个联系方式`)

  // 创建示例答案
  const answers = await Promise.all([
    // 张小明的答案
    prisma.answer.create({
      data: {
        userId: users[0].id,
        questionId: questions[0].id,
        selectedOption: '追求真理'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[0].id,
        questionId: questions[1].id,
        selectedOption: '冷静分析，制定计划'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[0].id,
        questionId: questions[2].id,
        selectedOption: '深度一对一交流'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[0].id,
        questionId: questions[3].id,
        selectedOption: '非常好奇，积极尝试'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[0].id,
        questionId: questions[4].id,
        selectedOption: '独立思考'
      }
    }),

    // 李思思的答案
    prisma.answer.create({
      data: {
        userId: users[1].id,
        questionId: questions[0].id,
        selectedOption: '个人成长'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[1].id,
        questionId: questions[1].id,
        selectedOption: '冷静分析，制定计划'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[1].id,
        questionId: questions[2].id,
        selectedOption: '小组讨论'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[1].id,
        questionId: questions[3].id,
        selectedOption: '谨慎评估后决定'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[1].id,
        questionId: questions[4].id,
        selectedOption: '系统化学习'
      }
    }),

    // 王哲学的答案
    prisma.answer.create({
      data: {
        userId: users[2].id,
        questionId: questions[0].id,
        selectedOption: '追求真理'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[2].id,
        questionId: questions[1].id,
        selectedOption: '先尝试，再调整'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[2].id,
        questionId: questions[2].id,
        selectedOption: '深度一对一交流'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[2].id,
        questionId: questions[3].id,
        selectedOption: '谨慎评估后决定'
      }
    }),
    prisma.answer.create({
      data: {
        userId: users[2].id,
        questionId: questions[4].id,
        selectedOption: '讨论交流'
      }
    })
  ])

  console.log(`创建了 ${answers.length} 个答案`)

  console.log('示例数据插入完成！')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
