/*
  版本切換列（所有頁面共用）
  新增一個職缺版本只要兩步：
  1. 複製 second-floor 資料夾，改名（例如 abc-company），修改內容
  2. 在下面 VERSIONS 加一行：{ path: 'abc-company/', label: '公司 職缺名', hidden: true }
  hidden: true 表示這個版本不會出現在其他頁面的切換列，只有拿到網址的人進得去。
  切換列只在有兩個以上可顯示的版本時才出現。
*/
(function () {
  var VERSIONS = [
    { path: '', label: '通用版' },
    { path: 'second-floor/', label: '貳樓 人才管理部', hidden: true }
  ];

  var me = document.currentScript;
  var base = me.src.replace(/versions\.js(\?.*)?$/, '');
  var here = location.href.split('#')[0].split('?')[0].replace(/index\.html$/, '');

  var css = document.createElement('style');
  css.textContent =
    '.ver-bar{position:sticky;top:0;z-index:50;background:#1f2d3a;color:#bdc3c7;' +
    'font:14px/1.5 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;' +
    'display:flex;align-items:center;gap:8px;padding:6px max(5vw,12px);overflow-x:auto;' +
    'white-space:nowrap;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
    '.ver-bar::-webkit-scrollbar{display:none}' +
    '.ver-bar span{flex:none;font-size:13px}' +
    '.ver-bar a{flex:none;color:#ecf0f1;text-decoration:none;padding:6px 14px;min-height:36px;' +
    'display:inline-flex;align-items:center;border-radius:18px;border:1px solid #3d5466}' +
    '.ver-bar a[aria-current=page]{background:#2980b9;border-color:#2980b9;color:#fff;font-weight:500}' +
    '@media print{.ver-bar{display:none}}';
  document.head.appendChild(css);

  var bar = document.createElement('nav');
  bar.className = 'ver-bar';
  bar.setAttribute('aria-label', '履歷版本');
  var shown = VERSIONS.filter(function (v) {
    return !v.hidden || here === base + v.path;
  });
  if (shown.length < 2) return;
  var html = '<span>履歷版本</span>';
  shown.forEach(function (v) {
    var url = base + v.path;
    var cur = here === url ? ' aria-current="page"' : '';
    html += '<a href="' + url + '"' + cur + '>' + v.label + '</a>';
  });
  bar.innerHTML = html;
  document.body.insertBefore(bar, document.body.firstChild);
})();
