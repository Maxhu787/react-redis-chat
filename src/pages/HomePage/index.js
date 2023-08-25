import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"
// import { Navigate } from "react-router-dom"
import CustomNavbar from "../../components/CustomNavbar"
import CustomSidebar from "../../components/CustomSidebar"
import { Button, Container, Header, Content, Footer, Sidebar } from 'rsuite';
import './styles.scss';

const HomePage = ({ socket }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const [activeKey, setActiveKey] = useState(null);

  const [activeSidenavKey, setActiveSidenavKey] = useState('1');
  const [openKeys, setOpenKeys] = React.useState(['3', '4']);
  const [expanded, setExpand] = React.useState(true);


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
      : <div className='home show-container'>
        <Container>
          <Header>
            <CustomNavbar activeKey={activeKey} onSelect={setActiveKey} />
          </Header>
          <Container>
            <Sidebar>
              <CustomSidebar
                activeKey={activeSidenavKey}
                openKeys={openKeys}
                onSelect={setActiveSidenavKey}
                onOpenChange={setOpenKeys}
                expanded={expanded}
                onExpand={setExpand}
              />
            </Sidebar>
            <Content>
              <div className='main'>
                <br/>
                Logged in<br />
                <Button appearance='primary' onClick={routeChange}>Chat</Button>
                <br />
                <button className='button' onClick={logout}>Log out</button>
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