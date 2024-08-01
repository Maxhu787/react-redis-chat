import React, { useEffect, useState, useRef } from "react";
import "./styles.scss";

function Test() {
  const [showNav, setShowNav] = useState(false);
  return (
    <div className="test">
      <SideBar showNav={showNav} setShowNav={setShowNav} />
      <button
        className="showNav"
        style={{
          display: showNav ? "none" : "block",
          backgroundColor: "rgb(31, 31, 34)",
          color: "#fff",
        }}
        onClick={() => setShowNav(true)}
      >
        &gt;
      </button>
      <Chat />
    </div>
  );
}

function SideBar(props) {
  return (
    <div
      className="sideBar"
      style={{ display: props.showNav ? "flex" : "none" }}
    >
      <h1>Public Chat</h1>
      <ul>
        <li>
          <a
            href="https://github.com/Maxhu787/"
            target="_blank"
            rel="noopener noreferrer"
          >
            g4o2
          </a>
        </li>
        <li>user</li>
        <li>user</li>
        <li>test</li>
      </ul>
      <button
        className="signIn"
        onClick={() => {
          alert("sign in");
        }}
      >
        Sign in
      </button>
      <button className="hideNav" onClick={() => props.setShowNav(false)}>
        Hide Navigation
      </button>
    </div>
  );
}

function Chat() {
  const [messages, setMessages] = useState([]);
  const handleNewMessage = (newMessage) => {
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  };

  return (
    <div className="chat">
      <Messages messages={messages} />
      <MessageForm onMessageSubmit={handleNewMessage} />
    </div>
  );
}

function Messages({ messages }) {
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    scrollMessagesToBottom();
  }, [messages]);

  const scrollMessagesToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  };

  return (
    <div className="messages" ref={messagesContainerRef}>
      <ul>
        {messages.map((message, index) => (
          <>
            <img
              className="pfp"
              src="https://lh3.googleusercontent.com/a/ACg8ocL1XmrJSk6eDSZGHBKLLKjNf9JuCRVlSp8vLZATLAUe70JZVcs=s96-c-rg-br100"
            />
            <li key={index}>
              {message.text}
              <span>{message.timestamp}</span>
            </li>
          </>
        ))}
      </ul>
    </div>
  );
}

function MessageForm({ onMessageSubmit }) {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = e.target.elements.name;
    if (input.value) {
      let date = new Date().toLocaleString();
      let message = input.value;
      onMessageSubmit({ text: message, timestamp: date });
      input.value = "";
    }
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

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="messageForm">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type [/] to select"
          maxlength="2000"
          name="name"
          ref={inputRef}
        />
        <input type="submit" value="Send" />
      </form>
    </div>
  );
}

export default Test;
