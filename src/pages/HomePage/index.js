import React, { useState } from 'react'
// import { useNavigate } from "react-router-dom"
// import { Navigate } from "react-router-dom"
import CustomNavbar from "../../components/CustomNavbar"
import { Container, Header, Content, Footer, Panel } from 'rsuite';
import './styles.scss';

const HomePage = ({ socket }) => {
  // const navigate = useNavigate();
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
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img"/>
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
                <Panel shaded bordered bodyFill style={{ display: 'inline-block', width: 240 }}>
                  <img src="https://via.placeholder.com/240x240" height="240" alt="img" />
                  <Panel header="RSUITE">
                    <p>
                      <small>
                        A suite of React components, sensible UI design, and a friendly development experience.
                      </small>
                    </p>
                  </Panel>
                </Panel>
              </div>
            </Content>
          </Container>
          <Footer>
            <div className='footer'>
              Footer
            </div>
          </Footer>
        </Container>
        </div>}
    </div>
  )
}

export default HomePage;