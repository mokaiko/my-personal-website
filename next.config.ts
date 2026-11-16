import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  images: {
    // 只有 seadn.io 上的 NFT 图片走图片优化；其他远程小图标用 unoptimized 直出
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i2.seadn.io",
        port: "",
        pathname: "/**",
        search: "?w=1000",
      },
    ],
  },
};

export default nextConfig;
