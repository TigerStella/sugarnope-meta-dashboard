import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 부모 폴더에 다른 프로젝트 lockfile이 있어 발생하는 workspace-root 경고 제거
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
