/**
 * Environment Validation
 */
const required = ['B1_SL_URL', 'B1_COMPANY_DB', 'B1_USER', 'B1_PASSWORD', 'JWT_SECRET'];

const validate = () => {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.error(`\u274C Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }
  console.log('\u2705 Environment variables validated');
};

module.exports = { validate };
