const express = require("express");
const validateForm = require("../controllers/validateForm");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcrypt");

router.post("/login", (req, res) => {
  validateForm(req, res);
})

router.post("/signup", async (req, res) => {
  validateForm(req, res);

  const existingUser = await pool.query(
    "SELECT username from users WHERE username=$1",
    [req.body.username]
  );

  if(existingUser.rowCount === 0) {
    // register
    const passHash = await bcrypt.hash(req.body.password, 10);
    const newUserQuery = await pool.query(
      "INSERT INTO users(username, passhash) VALUES($1,$2) RETURNING username",
      [req.body.username, passHash]
    );
    res.json({ loggedIn: true, newUserQuery })
  } else {
    res.json({ loggedIn: false, status: "Username taken" })
  }
})

module.exports = router;