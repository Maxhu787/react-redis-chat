import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';
import { Navbar, Nav } from 'rsuite';
import HomeIcon from '@rsuite/icons/legacy/Home';
import CogIcon from '@rsuite/icons/legacy/Cog';
import profileImage from '../../images/user3.png'
import './styles.scss';

const CustomNavbar = ({ onSelect, activeKey, ...props }) => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // document.title = activeKey;
    switch(activeKey) {
      case "1":
        navigate("/")
        break;
      case "2":
        navigate("/chat")
        break;
      default:
        break;
    }
  }, [activeKey, navigate])

  return (
    <Navbar {...props} className="nav-bar">
      <Navbar.Brand href="https://maxhu787.github.io" target="_blank">TCSN</Navbar.Brand>
      <Nav onSelect={onSelect} activeKey={activeKey}>
        <Nav.Item eventKey="1" icon={<HomeIcon />}>
          Home
        </Nav.Item>
        <Nav.Item eventKey="2">Chat</Nav.Item>
        <Nav.Item eventKey="3">Users</Nav.Item>
        <Nav.Menu title="About">
          <Nav.Item eventKey="4">Company</Nav.Item>
          <Nav.Item eventKey="5">Team</Nav.Item>
          <Nav.Item eventKey="6">Contact</Nav.Item>
          <Nav.Item eventKey="7">Credits</Nav.Item>
        </Nav.Menu>
      </Nav>
      <Nav pullRight>
        <Nav.Item icon={<img src={profileImage} alt="profile" />}>Profile</Nav.Item>
        <Nav.Item icon={<CogIcon />}>Settings</Nav.Item>
      </Nav>
    </Navbar>
  );
};

export default CustomNavbar;