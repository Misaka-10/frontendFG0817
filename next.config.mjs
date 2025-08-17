/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Google Maps で必要な設定
    serverComponentsExternalPackages: []
  },
  // Google Maps API のための CSP 設定
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googleapis.com *.gstatic.com",
              "style-src 'self' 'unsafe-inline' *.googleapis.com fonts.googleapis.com",
              "img-src 'self' data: blob: *.googleapis.com *.gstatic.com maps.gstatic.com *.unsplash.com",
              "font-src 'self' fonts.gstatic.com",
              "connect-src 'self' *.googleapis.com *.gstatic.com",
              "frame-src 'self' *.google.com",
              "worker-src 'self' blob:",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

export default nextConfig;