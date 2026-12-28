const config = {
  title: "Jeel Modiya | Graphic Designer & WordPress Developer in Dubai",
  description: {
    long: "Portfolio of Jeel Modiya, a Dubai-based Graphic Designer, Social Media Content Creator, Video Editor and WordPress Web Designer. UAE real-estate launch campaigns, Instagram carousels and reels, event artwork, and WordPress websites with Elementor.",
    short:
      "Dubai-based Graphic Designer and WordPress Developer creating social media campaigns, reels and WordPress websites.",
  },
  keywords: [
    "Jeel Modiya",
    "Graphic Designer Dubai",
    "Social Media Designer Dubai",
    "Video Editor Dubai",
    "WordPress Developer Dubai",
    "Elementor",
    "Instagram carousel design",
    "real estate marketing design UAE",
  ],
  author: "Jeel Modiya",
  email: "jeelmodiya@gmail.com",
  site: "https://jeel-modiya-portfolio-apz4.vercel.app",
  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/jeel-modiya-a5070b304/",
    github: "https://github.com/Jeelmodiya/",
  },
};
export { config };
