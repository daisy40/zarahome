import antfu from '@antfu/eslint-config'

export default antfu({
  formatters: true,
  typescript: true,
  vue: true,
}, {
  files: ['pnpm-workspace.yaml'],
  rules: {
    'pnpm/yaml-enforce-settings': ['error', {
      settings: {
        minimumReleaseAgeExcludePrune: true,
        shellEmulator: true,
      },
    }],
  },
})
