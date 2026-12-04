import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site runs as a container on our own server (deploy/), and standalone
  // output is what lets the image ship server.js without the whole node_modules.
  output: "standalone",
  images: {
    // WebP only: the AVIF encoder hangs the dev optimizer outright (requests
    // with an image/avif Accept header never return), and at these sizes the
    // savings over WebP would be noise anyway.
    formats: ["image/webp"],
  },
};

export default nextConfig;
