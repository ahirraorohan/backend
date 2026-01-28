const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "Rohan@123",
  database: "auth_db",
  port: 5432,
});

module.exports = pool;
