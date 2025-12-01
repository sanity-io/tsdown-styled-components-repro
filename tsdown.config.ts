import { defineConfig } from 'tsdown'

export default defineConfig({
  platform: 'neutral',
  inputOptions: (options) => ({
    ...options,
    transform: {
      ...options.transform,
      plugins: {
        ...options.transform?.plugins,
        styledComponents: {
          transpileTemplateLiterals: false,
          pure: true,
        },
      },
    },
  })
})
