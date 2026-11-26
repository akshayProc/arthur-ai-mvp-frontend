const repoName = "arthur-ai-mvp-frontend";

const nextConfig = {
  output: "export",
  basePath: process.env.GITHUB_PAGES ? `/${repoName}` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;