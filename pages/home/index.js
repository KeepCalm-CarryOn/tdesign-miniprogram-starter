import Message from 'tdesign-miniprogram/message/index';
import request from '~/api/request';

Page({
  data: {
    enableBoy: false,
    enableGirl: false,
    boySwiperList: [],
    boyCardInfo: [],
    girlSwiperList: [],
    girlCardInfo: [],
  },

  async onReady() {},

  async loadHomeData() {
    try {
      const res = await request('getHomeData');
      console.log('数据：', res);
      this.setData({
        boyCardInfo: res.data.cardList || [],
        boySwiperList: res.data.swiperList || [],
        girlCardInfo: res.data.cardList || [],
        girlSwiperList: res.data.swiperList || [],
      });
    } catch (err) {
      console.error('错误：', err);
    }
  },

  onLoad(option) {
    this.loadHomeData();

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

  onRefreshBoy() {
    this.refreshBoy();
  },

  onRefreshGirl() {
    this.refreshGirl();
  },

  async refreshBoy() {
    this.setData({ enableBoy: true });
    try {
      const res = await request('getHomeData');
      this.setData({
        boyCardInfo: res.data.cardList || [],
        boySwiperList: res.data.swiperList || [],
      });
    } catch (err) {
      console.error('男生数据刷新失败：', err);
    }
    setTimeout(() => this.setData({ enableBoy: false }), 1500);
  },

  async refreshGirl() {
    this.setData({ enableGirl: true });
    try {
      const res = await request('getHomeData');
      this.setData({
        girlCardInfo: res.data.cardList || [],
        girlSwiperList: res.data.swiperList || [],
      });
    } catch (err) {
      console.error('女生数据刷新失败：', err);
    }
    setTimeout(() => this.setData({ enableGirl: false }), 1500);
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

