// Since `tailwind.config.js` is excluded from both tsconfig and Vite,
// we currently need to import values from the `/src` folder.
// More details: https://github.com/tailwindlabs/tailwindcss/issues/11097#issuecomment-1526886184
import { cubePreset } from '@bigstack-oss/cube-ui/theme'
import { cubePreset as legacyPreset } from '@cube-frontend/ui-theme/src'
import path from 'path'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{ts,tsx}',
    path.join(
      path.dirname(require.resolve('@cube-frontend/ui-library')),
      '**/*.{ts,tsx}',
    ),
    // Puts cube-ui's classes in this app's own stylesheet, in Tailwind's order.
    // Without it, this app's classes override cube-ui's from styles.css.
    require.resolve('@bigstack-oss/cube-ui'),
  ],
  // The legacy preset goes when the last legacy component does (batch 5).
  presets: [legacyPreset, cubePreset],
}
