const {Pool} = require("pg");
require("dotenv").config();

// const pool = new Pool({
//   database: process.env.DBNAME,
//   host: process.env.DBHOST,
//   password: process.env.DBPASS,
//   user: process.env.DBUSER,
//   port: process.env.DBPORT,
// });

const pool = new Pool({
  connectionString: "postgres://tcsn:password@localhost:5432/tcsn"
})

module.exports = pool;