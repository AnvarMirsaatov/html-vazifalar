const legacyRoutes = require("./legacy-routes.json");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  devIndicators: false,
  basePath,
  ...(basePath
    ? { output: "export", trailingSlash: true }
    : {
        async redirects() {
          return Object.entries(legacyRoutes).map(([source, destination]) => ({
            source,
            destination,
            permanent: true,
          }));
        },
      }),
};
