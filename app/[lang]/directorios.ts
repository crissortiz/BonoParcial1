import 'server-only'

const dictionaries = {
  en: () => import('@/diccionarios/en.json').then((module) => module.default),
  es: () => import('@/diccionarios/es.json').then((module) => module.default),
}

export type Locale = keyof typeof dictionaries

export const getDictionary = async (locale: Locale) => dictionaries[locale]()