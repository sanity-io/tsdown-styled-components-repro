# tsdown styled-components Plugin Bug Reproduction

## Summary

The `styledComponents` plugin in rolldown (via tsdown) does not process styled-components when using the **named import** `import { styled } from 'styled-components'`, which is the correct/official import syntax for styled-components v6+.

The plugin only transforms components when using `import styled from 'styled-components'` (default import), but styled-components v6+ doesn't have a default export, so this fails at runtime.

## Steps to Reproduce

```bash
git clone <this-repo>
pnpm install
pnpm build
```

Then inspect `dist/index.js`.

## Expected Behavior

Both `MyButtonFails` and `MyButtonWorks` should be transformed with:
- Minified CSS
- `withConfig({ displayName, componentId })`

## Actual Behavior

Only `MyButtonWorks` (which uses the incorrect default import) gets transformed:

**`dist/index.js` output:**
```js
import styled$1, { styled } from "styled-components";

//#region src/MyButtonFails.tsx
// ❌ NOT TRANSFORMED - raw template literal, no withConfig
const MyButtonFails = styled.button`
  border-radius: 8px;
  border: 1px solid transparent;
  ...
`;

//#region src/MyButtonWorks.tsx
// ✅ TRANSFORMED - minified CSS, has withConfig
const MyButtonWorks = styled$1.button.withConfig({
	displayName: "MyButtonWorks",
	componentId: "sc-9b5z59-0"
})`border-radius:8px;border:1px solid transparent;...`;
```


## Configuration

### `tsdown.config.ts`
```ts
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
```

## Environment

- tsdown: 0.16.4
- styled-components: ^6.1 (peer dependency)
- Node.js: v22+

## Notes

- styled-components v6 removed the default export, so `import styled from 'styled-components'` no longer works at runtime for ESM only CJS users.
- This means there's no working path: the correct import syntax isn't transformed, and the transformed import syntax doesn't work at runtime

