import React, { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom"
// import { Navigate } from "react-router-dom"
import CustomNavbar from "../../components/CustomNavbar"
import { Container, Header, Content, Footer, Panel } from 'rsuite';
import './styles.scss';
import profileImage from '../../images/user3.png'

const HomePage = ({ socket }) => {
  useEffect(() => {
    document.title = 'The Communication Station';
  }, []);
  const navigate = useNavigate();
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [activeKey, setActiveKey] = useState(null);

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

  return (
    <div className='home-page'>{!localStorage.getItem("username") ?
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
      : <div className='home show-container'>
        <Container>
          <Header style={{"position": "fixed", "width": "100%", "zIndex": "2"}}>
            <CustomNavbar activeKey={activeKey} onSelect={setActiveKey} logout={logout} />
          </Header>
          <Container style={{"marginTop": "50px"}}>
            <Content>
              <div className='main'>
                <div className="header">
                  <div>G4o2<span>Chat</span></div>
                </div>
                <br/>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240, backgroundColor: "#ccc", color: "#000" }}>
                  <img src={profileImage} height="240" alt="img"/>
                  <hr/>
                  <Panel header="User">
                    <p>
                      <small>
                        A random user of TCSN
                      </small>
                    </p>
                  </Panel>
                </Panel>
              </div>
            </Content>
          </Container>
          <Footer>
            <div className='footer'>
              {/* Footer */}
            </div>
          </Footer>
        </Container>
        </div>}
    </div>
  )
}

export default HomePage;