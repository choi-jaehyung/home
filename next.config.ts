import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
  async redirects() {
    return [
      // Career는 About에 통합됨
      { source: "/career", destination: "/about#career", permanent: true },
      { source: "/ko/career", destination: "/about#career", permanent: true },
      { source: "/:lang(en|ja)/career", destination: "/about/:lang#career", permanent: true },
      // 옛 언어별 주소 → 언어 표시 없는 주소 (About만 언어별 페이지 유지)
      { source: "/:lang(en|ja)/about", destination: "/about/:lang", permanent: true },
      { source: "/:lang(ko|en|ja)", destination: "/", permanent: true },
      { source: "/:lang(ko|en|ja)/:path+", destination: "/:path+", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
