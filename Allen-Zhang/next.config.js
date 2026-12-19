/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Upgrades are decided by hand: no reminders that pause dev and build, or instructions in AGENTS.md.
    agentUpgrade: false,
  },
};

export default nextConfig;
