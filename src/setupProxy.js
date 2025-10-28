const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api/users',
    createProxyMiddleware({
      target: 'https://supportdesk2.vercel.app/api/users',
      changeOrigin: true,
    })
  );
  app.use(
    '/api/users/login',
    createProxyMiddleware({
      target: 'https://supportdesk2.vercel.app/api/users/login',
      changeOrigin: true,
    })
  );
  app.use(
    '/api/tickets',
    createProxyMiddleware({
      target: 'https://supportdesk2.vercel.app/api/tickets',
      changeOrigin: true,
    })
  );
};

// module.exports = function(app) {
//   app.use(
//     '/api/users',
//     createProxyMiddleware({
//       target: 'http://localhost:5000/api/users',
//       changeOrigin: true,
//     })
//   );
//   app.use(
//     '/api/users/login',
//     createProxyMiddleware({
//       target: 'http://localhost:5000/api/users/login',
//       changeOrigin: true,
//     })
//   );
//   app.use(
//     '/api/tickets',
//     createProxyMiddleware({
//       target: 'http://localhost:5000/api/tickets',
//       changeOrigin: true,
//     })
//   );
// };