export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("./src/css");

  return {
    dir: {
      input: "src",
      output: "docs",
      inlcudes: "_includes",
    },
  };
}
