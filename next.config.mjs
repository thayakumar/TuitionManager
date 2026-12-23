/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["@libsql/client"],
  // The guides are read from disk by their authorised route, so ship them with it.
  outputFileTracingIncludes: { "/teacher-guides/[file]": ["./teacher-guides/*.pdf"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
      ...["gridcraft-web-fdc723373f2aa0d8.js", "gridcraft-web-fdc723373f2aa0d8_bg.wasm"].map((asset) => ({
        source: "/office-editor/gridcraft/" + asset,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      })),
    ];
  },
  experimental: {
    staleTimes: { dynamic: 0, static: 0 },
    serverActions: { bodySizeLimit: "11mb" },
  },
};

export default nextConfig;
