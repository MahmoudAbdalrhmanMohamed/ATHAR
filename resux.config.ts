export default defineResuxConfig({
  deploy: {
    target: "static"
  },
  modules: [
    "resux:security",
    "resux:performance"
  ],
  app: {
    head: {
      link: [
        { rel: "stylesheet", href: "/styles.css" }
      ],
      meta: [
        { name: "twitter:image", content: "https://athar-ivory.vercel.app/assets/logo.jpg" }
      ]
    }
  },
  runtimeConfig: {
    public: {
      appName: "أثر للعطور"
    }
  }
})
