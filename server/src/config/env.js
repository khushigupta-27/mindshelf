function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

// Getters read each value when it is needed, so tests can run without a full .env
export const env = {
  get port() {
    return Number(process.env.PORT) || 5000;
  },
  get isProduction() {
    return process.env.NODE_ENV === 'production';
  },
  get mongoUri() {
    return required('MONGODB_URI');
  },
  get jwtSecret() {
    return required('JWT_SECRET');
  },
  get countryCode() {
    return process.env.DEFAULT_COUNTRY_CODE || '91';
  },
};