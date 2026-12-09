import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/homepage/GalleryHomepage.html",
        destination: "/",
        permanent: false,
      },
      {
        source: "/exhibitions/ExhibitionEvents.html",
        destination: "/exhibitions",
        permanent: false,
      },
      {
        source: "/events",
        destination: "/exhibitions",
        permanent: false,
      },
      {
        source: "/works/WorksCatalog.html",
        destination: "/works",
        permanent: false,
      },
      {
        source: "/about/AboutArtist.html",
        destination: "/about",
        permanent: false,
      },
      {
        source: "/contact/ContactAtelier.html",
        destination: "/contact",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
