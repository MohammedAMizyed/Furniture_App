// Fake data for the About page. Everything here is made up for practice.
// Only language-independent values live here (numbers, years, icons).
// Each `key` points to the translated text in messages/{en,ar}.json
// under "AboutPage".

export const stats = [
  { key: "experience", value: "12+" },
  { key: "customers", value: "25K" },
  { key: "designs", value: "1,200" },
  { key: "showrooms", value: "18" },
] as const

export const values = [
  { key: "craft" },
  { key: "leaf" },
  { key: "design" },
  { key: "heart" },
] as const

export const team = [
  { key: "sarah" },
  { key: "omar" },
  { key: "lina" },
  { key: "david" },
] as const

export const milestones = [
  { key: "workshop", year: "2014" },
  { key: "showroom", year: "2017" },
  { key: "online", year: "2020" },
  { key: "global", year: "2024" },
] as const
