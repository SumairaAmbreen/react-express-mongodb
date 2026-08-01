const env = process.env.NODE_ENV || "development";

if (env === "development" || env === "test") {
  const config = require("./config.json");
  const envConfig = config[env];

  Object.keys(envConfig).forEach((key) => {
    // Use config.json only when the variable was not supplied externally.
    if (!process.env[key]) {
      process.env[key] = envConfig[key];
    }
  });
}

console.log({
  PORT: process.env.PORT,
  MONGODB_URI_CONFIGURED: Boolean(process.env.MONGODB_URI),
});