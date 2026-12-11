// Babel solo lo usa Jest: traduce JSX e import/export a algo que Node entiende.
// (Vite, al hacer npm run dev / build, usa su propio compilador y no lee este archivo).
module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
};
