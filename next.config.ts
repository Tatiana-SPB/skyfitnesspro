module.exports = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/skyfitnesspro/main',
        permanent: true,
      },
    ];
  },
};
