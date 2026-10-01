# 合成完整原片前要改的（用户已确认，暂不动）

- [x] 第 24 小节进入地球的闪白恢复原强度：`ch4_aftermath.js` earth() 的 `flash: .45 * Math.exp(-lt * 9)` 改回 `flash: .9 * Math.exp(-lt * 7)`。
- [x] Code Red 大楼的红色跑马灯不能在第 28 小节第 1 拍突然出现：要么画面淡入时就已经在滚动，要么从右侧滚进来。`ch4_aftermath.js` codeRed()。
