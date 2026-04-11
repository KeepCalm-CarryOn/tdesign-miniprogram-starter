import Message from 'tdesign-miniprogram/message/index';
import request from '~/api/request';

// 获取应用实例
// const app = getApp()

Page({
  data: {
    enable: false,
    swiperList: [],
    cardInfo: [],
    // 发布
    motto: 'Hello World',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    canIUseGetUserProfile: false,
    canIUseOpenData: wx.canIUse('open-data.type.userAvatarUrl') && wx.canIUse('open-data.type.userNickName'), // 如需尝试获取用户信息可改为false
  },
  // 生命周期
  async onReady() {
    try {
      const res = await request('getHomeData');
      console.log('数据：', res);
      this.setData({
        cardInfo: res.data.cardList || [],
        focusCardInfo: (res.data.cardList || []).slice(0, 3),
        swiperList: res.data.swiperList || []
      });
      console.log("✅ 最终传给轮播的数据：", this.data.swiperList)
this.data.swiperList.forEach((item, index) => {
  console.log(`轮播${index} 的 img =`, item.img)
})
    } catch (err) {
      console.error('错误：', err);
    }
  },
  onLoad(option) {
    if (wx.getUserProfile) {
      this.setData({
        canIUseGetUserProfile: true,
      });
    }
    if (option.oper) {
      // ====================================================
      // TODO: 发布/保存成功提示 - 配合发布功能使用，暂时隐藏
      // 启用方法：取消下方注释，删除此注释块
      // ====================================================
      // let content = '';
      // if (option.oper === 'release') {
      //   content = '发布成功';
      // } else if (option.oper === 'save') {
      //   content = '保存成功';
      // }
      // this.showOperMsg(content);
    }
  },
  onRefresh() {
    this.refresh();
  },
  async refresh() {
    this.setData({
      enable: true,
    });
    const [cardRes, swiperRes] = await Promise.all([
      request('/home/cards').then((res) => res.data),
      request('/home/swipers').then((res) => res.data),
    ]);

    setTimeout(() => {
      this.setData({
        enable: false,
        cardInfo: cardRes.data,
        swiperList: swiperRes.data,
      });
    }, 1500);
  },
  showOperMsg(content) {
    Message.success({
      context: this,
      offset: [120, 32],
      duration: 4000,
      content,
    });
  },
  // ====================================================
  // TODO: 发布页跳转方法 - 暂时隐藏
  // 启用方法：取消下方注释，删除此注释块；
  //           同时恢复 index.wxml 中的发布按钮注释
  // ====================================================
  // goRelease() {
  //   wx.navigateTo({
  //     url: '/pages/release/index',
  //   });
  // },
});
