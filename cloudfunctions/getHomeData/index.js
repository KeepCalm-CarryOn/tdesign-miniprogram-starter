// 云函数入口文件
const cloud = require('wx-server-sdk')

// 初始化云开发，自动匹配当前环境
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  try {
    // 1. 查询卡片数据集合（和你截图的 home_cards 完全一致）
    const cardRes = await db.collection('home_cards').get()
    // 2. 查询轮播图数据集合（和你截图的 home_swipers 完全一致）
    const swiperRes = await db.collection('home_swipers').get()

    // 打印日志，方便排查
    console.log('卡片数据：', cardRes.data)
    console.log('轮播图数据：', swiperRes.data)

    return {
      code: 200,
      data: {
        cardList: cardRes.data,
        swiperList: swiperRes.data
      },
      msg: "请求成功"
    }
  } catch (err) {
    console.error('云函数执行错误：', err)
    return {
      code: 500,
      msg: "获取数据失败",
      error: err
    }
  }
}