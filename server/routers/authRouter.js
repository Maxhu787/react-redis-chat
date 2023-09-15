const express = require("express");
const router = express.Router();
const Yup = require("yup");

const formSchema = Yup.object({
  username: Yup.string()
    .required('username required')
    .min(2, "username too short")
    .max(32, "username too long"),
  password: Yup.string()
    .required('password required')
    .min(6, "password too short")
    .max(128, "password too long"),
})

router.post("/login", (req, res) => {
  const formData = req.body;
  formSchema
    .validate(formData)
    .catch(err => {
      res.status(422).send();
      console.log(err.errors);
    })
    .then(valid => {
      if (valid) {
        console.log("form is good")
      }
    })
})

module.exports = router;