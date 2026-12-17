// Page data for each project page, from its project in content/.
export default {
  eleventyComputed: {
    title: (d) => d.project.title,
    section: (d) => (d.project.disciplines.every((x) => x === "personal-work") ? "personal" : "projects"),
    description: (d) => d.project.description || d.project.intro,
    cardImage: (d) => d.project.cardImage,
    draft: (d) => Boolean(d.project.draft),
  },
};
