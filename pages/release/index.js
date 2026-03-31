// 发布页面：上传图片 → 存云存储 → 存数据库
Page({
  data: {
    originFiles: [], // 存放选中的图片
    gridConfig: { column: 4, width: 160, height: 160 },
    config: { count: 1 },
    tags: ['AI绘画', '版权素材', '原创', '风格灵动'],
    content: '' // 文本描述
  },

  // 图片选择成功
  handleSuccess(e) {
    const { files } = e.detail;
    this.setData({ originFiles: files });
  },

  // 删除图片
  handleRemove(e) {
    const { index } = e.detail;
    const { originFiles } = this.data;
    originFiles.splice(index, 1);
    this.setData({ originFiles });
  },

  // 获取输入的文字描述
  handleInput(e) {
    this.setData({ content: e.detail.value });
  },

  // 定位
  gotoMap() {
    wx.showToast({ title: '获取位置...', icon: 'none' });
  },

  // 存草稿（暂时不动）
  saveDraft() {
    wx.reLaunch({ url: '/pages/home/index?oper=save' });
  },

  // ==============================================
  // ✅ 真正发布：上传图片 + 保存数据库
  // ==============================================
  async release() {
    const { originFiles, content, tags } = this.data;

    // 1. 判断是否选了图片
    if (!originFiles || originFiles.length === 0) {
      wx.showToast({ title: '请选择图片', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '发布中...' });

    try {
      // 2. 拿到第一张图片的临时路径
      const filePath = originFiles[0].url;

      // 3. 上传到云存储
      const uploadResult = await wx.cloud.uploadFile({
        cloudPath: 'release/' + Date.now() + '.png', // 云存储路径
        filePath: filePath, // 本地临时路径
      });

      const fileID = uploadResult.fileID;

      // 4. 保存到数据库 → 首页会读取这个表
      await wx.cloud.database().collection('home_cards').add({
        data: {
          url: fileID,       // 图片
          desc: content,     // 文字描述
          tags: tags,        // 标签
          createTime: new Date() // 时间
        },
      });

      wx.hideLoading();
      wx.showToast({ title: '发布成功' });

      // 5. 跳回首页
      setTimeout(() => {
        wx.reLaunch({ url: '/pages/home/index' });
      }, 1500);

    } catch (err) {
      console.error('发布失败：', err);
      wx.hideLoading();
      wx.showToast({ title: '发布失败', icon: 'error' });
    }
  },
});