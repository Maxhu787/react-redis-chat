import { useNavigate } from "react-router-dom";
import './styles.scss';
import profileImage from '../../images/user3.png'

export default function Navbar() {
  const navigate = useNavigate()
  
  return (
    <div className='nav-bar'>
      <header class="navbar-header">
        <div class="container">
          <div class="logo-container">
            <span class="logo-header">
              <img class="logo" alt="logo" src={profileImage}/>
            </span>
          </div>
          <nav>
            <ul id="main-nav">
              <li><span onClick={() => navigate("/")}>Home</span></li>
              <li><span onClick={() => navigate("/chat")}>Chat</span></li>
              <li><span href="https://github.com/Maxhu787/" target="_blank">github</span></li>
            </ul>
          </nav>
        </div>
      </header>
    </div>
  )
}