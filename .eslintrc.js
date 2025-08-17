module.exports = {
  root: true,
  extends: [
    'universe/native',   // Expo’s recommended config for React Native
    'plugin:prettier/recommended' 
  ],
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': ['error'],
  },
};
