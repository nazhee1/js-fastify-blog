require('dotenv').config();

const buildPostgresConfig = (databaseName) => ({
  dialect: 'postgres',
  database: databaseName,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  port: Number(process.env.DATABASE_PORT || 5432),
  host: process.env.DATABASE_HOST,
});

const shouldUsePostgres = (env) => {
  if (env === 'production') {
    return true;
  }

  return Boolean(process.env.DATABASE_HOST);
};

module.exports = {
  development: shouldUsePostgres('development')
    ? buildPostgresConfig(process.env.DATABASE_NAME)
    : {
        dialect: 'sqlite',
        storage: './database.sqlite',
      },
  production: buildPostgresConfig(process.env.DATABASE_NAME),
  test: shouldUsePostgres('test')
    ? buildPostgresConfig(process.env.TEST_DATABASE_NAME || process.env.DATABASE_NAME)
    : {
        dialect: 'sqlite',
        storage: './database.test.sqlite',
      },
};
