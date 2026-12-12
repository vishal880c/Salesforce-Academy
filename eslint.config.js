import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'dist-server.mjs']
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
