import { useState, useRef, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import './styles.scss';
import profileImage from '../../images/user3.png'
import ImageIcon from '@rsuite/icons/legacy/Image';

export default function ChatPage(props) {
  const [showNav, setShowNav] = useState(true);
  const username = localStorage.getItem("username");
  useEffect(() => {
    props.socket.emit("newUser", { username, socketID: props.socket.id })
  })

  return (
    <div className='chat-page'>
      {localStorage.getItem("username") ?  
    <div className="app">
      <SideBar showNav={showNav} setShowNav={setShowNav} socket={props.socket} />
      <button className='showNav' style={{ display: showNav ? 'none' : 'block', backgroundColor: 'rgb(31, 31, 34)', color: '#fff' }}
        onClick={() => setShowNav(true)}>&gt;</button>
      <Chat socket={props.socket} />
    </div>
        : <Navigate to="/" replace />}
    </div>
  )
}

function SideBar(props) {
  const [users, setUsers] = useState([]);

  const navigate = useNavigate()
  const handleLeaveChat = () => {
    localStorage.removeItem("username")
    navigate("/")
    // window.location.reload()
  }
  useEffect(() => {
    props.socket.on("newUserResponse", data => setUsers(data))
  }, [props.socket, users])

  return (
    <div className="sideBar" style={{ display: props.showNav ? 'flex' : 'none' }}>
      <h1>Online Users</h1>
      <ul>
        {users.map(user => <li key={user.socketID}>{user.username}</li>)}
      </ul>
      <button className="signOut" onClick={handleLeaveChat}>Sign out</button>
      <button className="exitChat" onClick={() => navigate("/")}>Exit chat</button>
      <button className="hideNav" onClick={() => props.setShowNav(false)}>Hide Navigation</button>
    </div>
  )
}

function Chat(props) {
  const [messages, setMessages] = useState([]);
  const [typingStatus, setTypingStatus] = useState("")

  useEffect(() => {
    props.socket.on("messageResponse", data => setMessages([...messages, data]))
  }, [props.socket, messages])

  useEffect(() => {
    let typingTimeout;

    props.socket.on("typingResponse", data => {
      setTypingStatus(data);

      clearTimeout(typingTimeout);
      typingTimeout = setTimeout(() => {
        setTypingStatus("");
      }, 5000);
    });

    return () => {
      clearTimeout(typingTimeout);
    };
  }, [props.socket]);

  return (
    <div className="chat">
      <Messages messages={messages} />
      <MessageForm socket={props.socket} typingStatus={typingStatus} />
    </div>
  )
}

function Messages({ messages }) {
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    scrollMessagesToBottom();
  }, [messages]);

  const scrollMessagesToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  return (
    <div className="messages" ref={messagesContainerRef}>
      <ul>
        {messages.map((message, index) => (
          <li key={index}>
            <img src={profileImage} alt='alt' className='profile-image'/>
            <span className='message-name'>{message.name} <span className='message-timestamp'>{message.timestamp}</span></span>
            <span className='message-text'>{message.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MessageForm(props) {
  const inputRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const handleTyping = () => props.socket.emit("typing", `${localStorage.getItem("username")} is typing`)

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = e.target.elements.name;
    if ((input.value || selectedImage) && localStorage.getItem("username")) {
      let message = input.value;
      if(selectedImage) {
        /*async function getImageURL() {
          const formData = new FormData();
          formData.append('image', selectedImage);
          const responce = await fetch(("http://localhost:4000/image"), {
            method: 'POST',
            body: formData
          })
          const data = await responce.json();
          let imageURL = data['filename']

          let timestamp = new Date().toUTCString();
          props.socket.emit("message",
            {
              text: message.concat(" ", imageURL),
              timestamp: timestamp,
              name: localStorage.getItem("username"),
              id: `${props.socket.id}${Math.random()}`,
              socketID: props.socket.id
            }
          )
        }
        getImageURL()
        */
        const formData = new FormData();
        formData.append('image', selectedImage);
        fetch(("http://localhost:4000/image"), {
          method: 'POST',
          body: formData
        })
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response not ok');
          }
          return response.json();
        })
        .then(data => {
          console.log('Image upload successful:', data['filename']);
          let timestamp = new Date().toUTCString();
          props.socket.emit("message",
            {
              text: message.concat(" ", data['filename']),
              timestamp: timestamp,
              name: localStorage.getItem("username"),
              id: `${props.socket.id}${Math.random()}`,
              socketID: props.socket.id
            }
          )
        })
        .catch(error => {
          console.error('Error uploading image:', error);
        });
        setSelectedImage(null)
      } else {
        let timestamp = new Date().toUTCString();
        let message = input.value;
        props.socket.emit("message",
          {
            text: message,
            timestamp: timestamp,
            name: localStorage.getItem("username"),
            id: `${props.socket.id}${Math.random()}`,
            socketID: props.socket.id
          }
        )
      }
    }
    input.value = '';
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const input = inputRef.current;
      if (event.keyCode === 191) {
        if (input === document.activeElement) {
          return;
        } else {
          input.focus();
          input.select();
          event.preventDefault();
        }
      }
      if (event.keyCode === 27) {
        if (input === document.activeElement) {
          input.blur();
          window.focus();
          event.preventDefault();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div>
      <div className='typing-status'>
        {props.typingStatus}
      </div>
    <div className="messageForm">
      {selectedImage && (
        <div className='image-preview'>
          <img
            alt="not found"
            width={"250px"}
            src={URL.createObjectURL(selectedImage)}
            // src={"http://ginva.com/wp-content/uploads/2012/07/city-skyline-wallpapers-008.jpg"}
          />
          <button onClick={() => setSelectedImage(null)}>Remove</button>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Type [/] to select" name="name" ref={inputRef} onKeyDown={handleTyping} onFocus={handleTyping} />
          <label for="file-upload" class="file-upload-button">
            <input
              id="file-upload"
              type="file"
              name="image"
              onChange={(event) => {
                // console.log(event.target.files[0]);
                setSelectedImage(event.target.files[0]);
              }}
            />
            <ImageIcon/>
          </label>
        <input type="submit" value="Send" />
      </form>
    </div>
    </div>
  )
}
