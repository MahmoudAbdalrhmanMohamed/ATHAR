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
      ]
    }
  },
  runtimeConfig: {
    public: {
      appName: "أثر للعطور"
    }
  }
})
