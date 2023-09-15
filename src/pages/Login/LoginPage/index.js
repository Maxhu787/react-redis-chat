import React, { useState, useEffect } from 'react'
import './styles.scss';
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import {
  VStack,
  Heading,
  ButtonGroup,
  Button,
} from '@chakra-ui/react'
import TextField from '../../../components/TextField'
import ToggleColorMode from '../../../components/ToggleColorMode'
import { Navigate, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Log in • TCSN';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault()
    // auth here
    localStorage.setItem("username", username)
    // socket.emit("newUser", { username, socketID: socket.id })
    // window.location.reload()
    navigate("/")
  }

  return (
    <div className='login-page'>
      <div className='login'>
        <div className="header">
          <div>G4o2<span>Chat</span></div>
        </div>
        <br />
        <form onSubmit={handleSubmit}>
          <div className='input-field'>
            <input name="username"
              type="text"
              id="username"
              value={username}
              placeholder="username"
              minLength={2}
              maxLength={32}
              autoComplete='off'
              autoCapitalize='off'
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div className='input-field'>
            <input name="password"
              type="password"
              id='password'
              value={password}
              placeholder="password"
              minLength={6}
              maxLength={128}
              autoComplete='off'
              autoCapitalize='off'
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button type="submit">Log in</button>
          <button id="signup" onClick={() => navigate("/signup")}>Sign up</button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage;