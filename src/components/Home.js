import React, { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom"
import { Navigate } from "react-router-dom";

const Home = ({ socket }) => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem("userName", userName)
    socket.emit("newUser", { userName, socketID: socket.id })
    navigate("/chat")
  }
  return (
    <>{!localStorage.getItem("userName") ?   
    
    <form className='home__container' onSubmit={handleSubmit}>
      <h2 className='home__header'>Sign in to g4o2 Chat</h2>
      <label htmlFor="username">Username</label>
      <input type="text"
        minLength={4}
        name="username"
        id='username'
        className='username__input'
        value={userName}
        onChange={e => setUserName(e.target.value)}
      />
      <button className='home__cta'>SIGN IN</button>
    </form>
      : <Navigate to="/chat" replace />}
    </>
  )
}

export default Home;