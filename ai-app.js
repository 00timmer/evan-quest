// Evan Quest 的 AI 助手（给家长用）：设计任务和奖励（共用组件见 ai.js）
(function () {
  function ctx() {
    try {
      var s = JSON.parse(localStorage.getItem('evanquest_state') || 'null'); if (!s) return '';
      var c = s.child || {}, week = {};
      (s.rewardHistory || []).forEach(function (r) { if (Date.now() - (r.at || 0) < 7 * 864e5) week[r.source] = (week[r.source] || 0) + 1; });
      return '孩子：' + (c.name || 'Evan') + '，等级 ' + c.level + '，金币 ' + c.coins + '，连续 ' + c.streak + ' 天\n' +
        '每日任务：' + (s.tasks || []).filter(function (t) { return t.enabled; }).map(function (t) { return t.name + '（' + (t.type === 'core' ? '必做' : '选做') + '，' + t.coins + ' 金币）'; }).join('；') + '\n' +
        '商店奖励：' + (s.shop || []).filter(function (x) { return x.active; }).map(function (x) { return x.name + ' ' + x.cost + ' 金币'; }).join('；') + '\n' +
        '最近 7 天奖励来源次数：' + JSON.stringify(week);
    } catch (e) { return ''; }
  }
  window.AI_APP = {
    app: 'questkid', title: 'Quest 助手（家长）', bottom: 84,
    placeholder: '比如：周末想加一个户外任务，有什么好点子？',
    chips: [
      { label: '新任务点子', q: '根据现在的任务，给 5 个新的、有趣的任务点子（适合周末），写清楚怎么算完成和给多少金币。' },
      { label: '奖励定价合理吗', q: '看看商店奖励的金币价格，和每天能挣的金币比，合理吗？怎么调？' },
      { label: '最近表现怎么样', q: '根据最近 7 天的记录，Evan 哪些任务做得好、哪些常漏？给家长 3 条建议。' }
    ],
    context: ctx
  };
})();
