const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://hukaixiang@localhost:5432/tcsn",
});
module.exports = pool;
