(function () {
  var map = {
    'woosong-3d-campus': 'https://woosong-3d-campus.vercel.app',
    'nocoding': 'https://no-coding-alpha.vercel.app',
    'predictionmode-shap': 'https://predictionmode-shap.vercel.app',
    'joey-ai-learning': 'https://joey-ai-learning.vercel.app',
    'en-mou-master--woosong-university': 'https://en-mou-master-woosong-university.vercel.app',
    'china-mou-master--woosong-university': 'https://china-mou-master-woosong-university.vercel.app'
  };
  var parts = location.pathname.split('/');
  var key = (parts[1] || '').toLowerCase();
  var base = map[key];
  if (!base) return;
  var rest = '/' + parts.slice(2).join('/');
  location.replace(base + rest + location.search + location.hash);
})();
