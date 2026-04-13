import request from '~/api/request';

Page({
  data: {
    isLoad: false,
    personalInfo: {},
    settingList: [
      { name: '联系客服', icon: 'service', type: 'service', url: '/pages/message/index' },
    ],
  },

  onLoad() {},

  async onShow() {
    const Token = wx.getStorageSync('access_token');
    if (Token) {
      this.setData({ isLoad: true });
    }
  },

  async getPersonalInfo() {
    const info = await request('/api/genPersonalInfo').then((res) => res.data.data);
    return info;
  },

  onLogin() {
    wx.navigateTo({ url: '/pages/login/login' });
  },

  onNavigateTo() {
    wx.navigateTo({ url: '/pages/my/info-edit/index' });
  },

  onEleClick(e) {
    const { type } = e.currentTarget.dataset.data;
    if (type === 'service') {
      wx.switchTab({ url: '/pages/message/index' });
    }
  },
});

