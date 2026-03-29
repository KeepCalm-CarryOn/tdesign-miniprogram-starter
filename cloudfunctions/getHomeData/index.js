const cloud = require('wx-server-sdk')
cloud.init({
  env: 'cloud1-3gylwg4fd9436773'
})
const db = cloud.database()

exports.main = async (event, context) => {
  console.log('云函数开始执行')
  try {
    const cardRes = await db.collection('home_cards').get()
    console.log('卡片数据：', cardRes.data)
    const swiperRes = await db.collection('home_swipers').get()
    console.log('轮播数据：', swiperRes.data)

    const cardList = cardRes.data || []
    const swiperList = swiperRes.data || []

    const fileIds = []
    cardList.forEach(item => {
      if (item.url && item.url.startsWith('cloud://')) {
        fileIds.push(item.url)
        console.log('卡片fileID：', item.url)
      }
    })
    swiperList.forEach(item => {
      if (item.img && item.img.startsWith('cloud://')) {
        fileIds.push(item.img)
        console.log('轮播fileID：', item.img)
      }
    })

    console.log('最终fileIDs：', fileIds)

    const urlMap = {}
    if (fileIds.length > 0) {
      const tempResult = await cloud.getTempFileURL({
        fileList: fileIds
      })
      console.log('临时链接结果：', tempResult)
      tempResult.fileList.forEach(item => {
        urlMap[item.fileID] = item.tempFileURL
      })
    }

    const newCardList = cardList.map(item => {
      return {
        ...item,
        url: urlMap[item.url] || item.url
      }
    })

    // ✅✅✅ 终极修复：TDesign swiper 必须用 imageUrl ✅✅✅
    const newSwiperList = swiperList.map(item => {
      const realUrl = urlMap[item.img] || item.img
      return {
        ...item,
        imageUrl: realUrl,  // 👈 👈 👈 这个才是 TDesign 认的！
        img: realUrl,
        image: realUrl
      }
    })

    console.log('返回给前端的数据：', {
      cardList: newCardList,
      swiperList: newSwiperList
    })

    return {
      code: 200,
      data: {
        cardList: newCardList,
        swiperList: newSwiperList
      },
      msg: "请求成功"
    }
  } catch (err) {
    console.error('云函数执行错误：', err)
    return {
      code: 500,
      data: { cardList: [], swiperList: [] },
      error: err.message
    }
  }
}