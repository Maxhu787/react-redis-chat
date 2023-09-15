import React, { useState, useEffect } from 'react'
import { Navigate, useNavigate } from "react-router-dom"
import CustomNavbar from "../../components/CustomNavbar"
import { Container, Header, Content, Footer, Panel } from 'rsuite';
import './styles.scss';
import profileImage from '../../images/user3.png'

const HomePage = ({ socket }) => {
  useEffect(() => {
    document.title = 'The Communication Station';
  }, []);
  const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState(null);

  const logout = () => {
    localStorage.removeItem("username");
    window.location.reload()
  }

  return (
    <div className='home-page'>{!localStorage.getItem("username") ?
      <Navigate to="/login" replace />
    : <div className='home show-container'>
        <Container>
          <Header style={{"position": "fixed", "width": "100%", "zIndex": "2"}}>
            <CustomNavbar username={localStorage.getItem("username")} activeKey={activeKey} onSelect={setActiveKey} logout={logout} />
          </Header>
          <Container style={{"marginTop": "50px"}}>
            <Content>
              <div className='main'>
                <div className="header">
                  <div>G4o2<span>Chat</span></div>
                </div>
                <br/>
                {/*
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
                */}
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