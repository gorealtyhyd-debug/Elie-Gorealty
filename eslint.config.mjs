import next from 'eslint-config-next';

const config = [
  ...next,
  { ignores: ['.next/**', 'node_modules/**', 'public/**', 'src/features/walkthrough/engine/**'] },
];
export default config;
