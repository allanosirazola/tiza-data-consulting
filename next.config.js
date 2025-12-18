const { i18n } = require('./next-i18next.config');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n,
  // Opcional: desactivar strict mode si causa problemas con i18n
  // reactStrictMode: false,
};

module.exports = nextConfig;