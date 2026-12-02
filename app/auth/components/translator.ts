/** Minimal translator signature, so zod schema factories don't depend on next-intl types */
export type Translator = (key: string, values?: Record<string, string | number>) => string
