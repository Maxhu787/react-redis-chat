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

const validateForm = (req, res) => {
  const formData = req.body;
  formSchema
    .validate(formData)
    .catch(err => {
      res.status(422).send();
      console.log(err.errors);
    })
    .then(valid => {
      if (valid) {
        res.status(200).send();
        console.log("form is good")
      }
    })
}

module.exports = validateForm;