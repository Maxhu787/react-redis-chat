import { useState, useRef, useEffect } from 'react';
import { Navigate, useNavigate } from "react-router-dom";
import './styles.scss';
import profileImage from '../../images/user3.png'
import ImageIcon from '@rsuite/icons/legacy/Image';

export default function ChatPage(props) {
  useEffect(() => {
    document.title = 'Chat';
  }, []);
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
  const [typingStatus, setTypingStatus] = useState([])

  useEffect(() => {
    props.socket.on("messageResponse", data => setMessages([...messages, data]))
  }, [props.socket, messages])

  useEffect(() => {
    let typingTimeout;

    props.socket.on("typingResponse", data => {
      setTypingStatus([...typingStatus, data]);

      clearTimeout(typingTimeout);
      typingTimeout = setTimeout(() => {
        setTypingStatus([]);
      }, 5000);
    });

    return () => {
      clearTimeout(typingTimeout);
    };
  }, [props.socket, typingStatus]);

  return (
    <div className="chat">
      <Messages messages={messages} />
      <MessageForm socket={props.socket} typingStatus={typingStatus} />
    </div>
  )
}

function Messages({ messages }) {
  const messagesContainerRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    scrollMessagesToBottom();
  }, [imagesLoaded, messages]);

  const scrollMessagesToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  const handleImageLoad = () => {
    setImagesLoaded(true);
  };

  const renderMessageTextWithImages = (text) => {
    const imageUrlRegex = /(https?:\/\/\S+\.(?:gif|png|jpe?g|webp))/gi;
    const textParts = text.split(imageUrlRegex);

    return textParts.map((part, index) => {
      if (part.match(imageUrlRegex)) {
        return <a href={part} target="_blank" rel="noreferrer noopener"><img key={index} src={part} alt="Uploaded" onLoad={handleImageLoad} /></a>;
      } else {
        return <span key={index}>{part}</span>;
      }
    });
  }

  return (
    <div className="messages" ref={messagesContainerRef}>
      <ul>
        {messages.map((message, index) => (
          <li key={index}>
            <img src={profileImage} alt='alt' className='profile-image'/>
            <span className='message-name'>{message.name} <span className='message-timestamp'>{message.timestamp}</span></span>
            <div className='message-text'>{renderMessageTextWithImages(message.text)}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MessageForm(props) {
  const { typingStatus } = props;
  const inputRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const handleTyping = () => props.socket.emit("typing", `${localStorage.getItem("username")}`)

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = e.target.elements.name;
    if ((input.value || selectedImage) && localStorage.getItem("username")) {
      let message = input.value;
      if(selectedImage) {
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
          // console.log('Image upload successful:', data['filename']);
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
        {/* {Array.isArray(typingStatus) && typingStatus.map((status, index) => (
          <div key={index}>{status}</div>
        ))} */}
        {typingStatus.length >= 1 ? typingStatus.slice(-1) : "No one"} is typing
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
        <input type="text" placeholder="Type [/] to select" name="name" autoComplete='off' autoCapitalize='off' ref={inputRef} onKeyDown={handleTyping} onFocus={handleTyping} />
        <input type="submit" value="Send" />
      </form>
    </div>
    </div>
  )
}
