const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: "postgres://hukaixiang@localhost:5432/tcsn",
});
module.exports = pool;
