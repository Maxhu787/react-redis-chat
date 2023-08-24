import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"
// import { Navigate } from "react-router-dom";
import './styles.scss';

const HomePage = ({ socket }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    // auth here
    localStorage.setItem("username", username)
    // socket.emit("newUser", { username, socketID: socket.id })
    window.location.reload()
  }
  const logout = () => {
    localStorage.removeItem("username");
    window.location.reload()
  }
  const routeChange = () => {
    navigate('chat');
  }

  return (
    <div className='home-page'>{!localStorage.getItem("username") ?
      <div className='login'>
        <div className="header">
          <div>G4o2<span>Chat</span></div>
        </div>
        <br />
        <form onSubmit={handleSubmit}>
          <div className='input-field'>
            <input type="text"
              minLength={2}
              name="username"
              id='username'
              value={username}
              placeholder="username"
              onChange={e => setUsername(e.target.value)}
            />
            {/* <label htmlFor="username">username</label> */}
          </div>
          <div className='input-field'>
            <input type="password"
              name="password"
              id='password'
              value={password}
              placeholder="password"
              onChange={e => setPassword(e.target.value)}
            />
            {/* <label htmlFor="password">password</label> */}
          </div>
          <button>Log in</button>
        </form>
        {/* <a>Sign up</a> */}
      </div>
      : <div style={{ "padding": "20px" }}>
        Logged in<br />
        <button className='home-button' onClick={routeChange}>Chat</button>
        <br/>
        <button className='home-button' onClick={logout}>Log out</button>
      </div>}
    </div>
  )
}

export default HomePage;