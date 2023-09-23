import React, { useEffect, useContext } from 'react'
import './styles.scss';
import { Formik } from 'formik'
import * as Yup from 'yup'
// import TextField from '../../../components/TextField'
// import ToggleColorMode from '../../../components/ToggleColorMode'
import { Navigate, useNavigate } from "react-router-dom";
import { AccountContext } from "../../../components/AccountContext";

const LoginPage = () => {
  const {setUser} = useContext(AccountContext);
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Log in • TCSN';
  }, []);

  return (
    <div className='login-page'>
      {localStorage.getItem("username") ? <Navigate to="/" replace /> : 
        <Formik initialValues={{ username: "", password: "" }}
          validationSchema={Yup.object({
            username: Yup.string()
              .required('username required'),
              // .min(2, "username too short")
              // .max(32, "username too long"),
            password: Yup.string()
              .required('password required'),
              // .min(6, "password too short")
              // .max(128, "password too long"),
          })}
          onSubmit={(values, actions) => {
            const vals = {...values}
            // localStorage.setItem("username", values["username"])
            actions.resetForm();
            fetch("http://localhost:4000/auth/login", {
              method: "POST",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(vals),
            }).catch(err => {
              return;
            }).then(res => {
              if(!res || !res.ok || res.status >= 400) {
                return;
              }
              return res.json();
            })
            .then(data => {
              if(!data) return;
              setUser({ ...data })
              navigate("/home")
              console.log(data);
            })
            // socket.emit("newUser", { username, socketID: socket.id })
            // window.location.reload()
            // alert(JSON.stringify(values, null, 2));
            // navigate("/")
          }}
        >
          {formik => (
          <div className='login'>
            <div className="header">
              <div>G4o2<span>Chat</span></div>
            </div>
            <br />
            <form onSubmit={formik.handleSubmit}>
              <div className='input-field'>
                <input name="username"
                  type="text"
                  placeholder="username"
                  minLength={2}
                  maxLength={32}
                  autoComplete='off'
                  autoCapitalize='off'
                  {...formik.getFieldProps('username')}
                />
                  {formik.touched.username && formik.errors.username ? (
                    <div style={{ color: "red" }}>{formik.errors.username}</div>
                ) : null}
              </div>
              <div className='input-field'>
                <input name="password"
                  type="password"
                  placeholder="password"
                  minLength={6}
                  maxLength={128}
                  autoComplete='off'
                  autoCapitalize='off'
                  {...formik.getFieldProps('password')}
                />
                  {formik.touched.password && formik.errors.password ? (
                    <div style={{color: "red"}}>{formik.errors.password}</div>
                ) : null}
              </div>
              <button type="submit">Log in</button>
              <button id="signup" onClick={() => navigate("/signup")}>Sign up</button>
            </form>
          </div>
          )}
        </Formik>
      }
    </div>
  )
}

export default LoginPage;