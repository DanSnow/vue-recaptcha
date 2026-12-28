// Stands in for Nuxt's `#imports` virtual module in tests; specs replace these with `vi.mock`
export function defineNuxtPlugin<T>(plugin: T): T {
  return plugin;
}

export function useRuntimeConfig() {
  return { public: {} };
}

export function useHead(_input: unknown) {}
