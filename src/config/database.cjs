const isProduction = !!process.env.DATABASE_URL;

module.exports = {
  dialect: 'postgres',
  ...(isProduction
    ? {
        url: process.env.DATABASE_URL,
        dialectOptions: {
          ssl: { require: true, rejectUnauthorized: false },
        },
      }
    : {
        host: 'localhost',
        port: 5432,
        username: 'admin',
        password: '14092000',
        database: 'dev-burguer-db',
      }),
  define: {
    timestamps: true,
    underscored: true,
    underscoredAll: true,
  },
};