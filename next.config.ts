import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pas de `output: "export"` : la route dynamique /api/mcp (serveur MCP)
  // exige des fonctions serveur. Les pages restent pré-rendues (SSG).
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
