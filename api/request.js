import config from '~/config';
const { envId } = config;

// 全局初始化云开发（只执行一次）
if (!wx.cloud) {
  console.error('请使用 2.2.3 或以上的基础库以使用云能力');
} else {
  wx.cloud.init({
    env: envId,
    traceUser: true,
  });
}

function request(url, method = 'GET', data = {}) {
  return new Promise((resolve, reject) => {
    wx.cloud.callFunction({
      name: url,
      data: data,
      success: res => {
        console.log('云函数返回结果：', res);
        if (res.result && res.result.code === 200) {
          resolve(res.result);
        } else {
          reject(res.result || res);
          wx.showToast({ 
            title: res.result?.msg || '请求失败', 
            icon: 'none' 
          });
        }
      },
      fail: err => {
        console.error('云函数调用失败：', err);
        reject(err);
        wx.showToast({ title: '云函数调用失败', icon: 'none' });
      }
    })
  });
}

export default request;