const {Pool} = require("pg");
require("dotenv").config();

const pool = new Pool({
  database: process.env.DBNAME,
  host: process.env.DBHOST,
  password: process.env.DBPASS,
  user: process.env.DBUSER,
  port:  process.env.DBPORT,
});

module.exports = pool;