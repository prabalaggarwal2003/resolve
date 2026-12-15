/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Short / legacy industry paths → SEO-optimized canonical URLs
    return [
      { source: '/industries/education', destination: '/industries/asset-management-for-schools-and-colleges', permanent: true },
      { source: '/industries/colleges', destination: '/industries/asset-management-for-schools-and-colleges', permanent: true },
      { source: '/industries/schools', destination: '/industries/asset-management-for-schools-and-colleges', permanent: true },
      { source: '/industries/healthcare', destination: '/industries/asset-management-for-hospitals-and-clinics', permanent: true },
      { source: '/industries/hospitals', destination: '/industries/asset-management-for-hospitals-and-clinics', permanent: true },
      { source: '/industries/clinics', destination: '/industries/asset-management-for-hospitals-and-clinics', permanent: true },
      { source: '/industries/construction', destination: '/industries/asset-management-for-construction', permanent: true },
      { source: '/industries/manufacturing', destination: '/industries/asset-management-for-manufacturing', permanent: true },
      { source: '/industries/it', destination: '/industries/asset-management-for-it-teams', permanent: true },
      { source: '/industries/retail', destination: '/industries/asset-management-for-retail-stores', permanent: true },
      { source: '/industries/offices', destination: '/industries/asset-management-for-offices', permanent: true },
      { source: '/industries/coworking', destination: '/industries/asset-management-for-coworking-spaces', permanent: true },
    ];
  },
  async rewrites() {
    return [
      { 
        source: '/api/:path*', 
        destination: process.env.NODE_ENV === 'development' 
          ? 'http://localhost:4000/api/:path*'
          : 'https://resolve-backend-77vy.onrender.com/api/:path*' 
      },
    ];
  },
};

module.exports = nextConfig;
