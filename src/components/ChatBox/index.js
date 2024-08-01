import { Button, HStack, /*Input*/ useColorModeValue } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import socket from "../../socket";
import { useContext } from "react";
import { MessagesContext } from "../../pages/HomePage";
import ImageIcon from "@rsuite/icons/legacy/Image";
import { Icon } from "@chakra-ui/react";
import { useState, useEffect, useRef } from "react";
import "./styles.scss";

const CustomInputComponent = (props) => {
  const inputRef = useRef(null);
  const bg = useColorModeValue("#fff", "#000");
  const borderColor = useColorModeValue(
    "rgb(214, 214, 214)",
    "rgb(34, 34, 34)",
  );

  useEffect(() => {
    const handleKeyPress = (event) => {
      const input = inputRef.current;

      if (event.keyCode === 191) {
        if (input === document.activeElement) {
          return;
        } else {
          event.preventDefault();
          if (inputRef.current) {
            input.focus();
            input.select();
          }
        }
      }
      if (event.keyCode === 27) {
        if (input === document.activeElement) {
          event.preventDefault();
          if (inputRef.current) {
            input.blur();
          }
          window.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <input
      ref={inputRef}
      name="message"
      placeholder="Type in your message..."
      autoComplete="off"
      style={{
        width: "100%",
        borderWidth: "1px",
        borderColor: borderColor,
        background: bg,
        paddingTop: "12px",
        paddingBottom: "12px",
        paddingLeft: "18px",
        paddingRight: "12px",
        borderRadius: "100px",
        fontSize: "16px",
        marginBottom: "16px",
        marginTop: "12px",
      }}
      type="text"
      {...props}
    />
  );
};

const ChatBox = ({ userid }) => {
  const { setMessages } = useContext(MessagesContext);
  const [selectedImages, setSelectedImages] = useState([]);
  const bg = useColorModeValue("#fff", "#000");
  const borderColor = useColorModeValue("#000", "#fff");
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    setSelectedImages((prevImages) => [...prevImages, ...files]);
  };

  const handleRemoveImage = (index) => {
    setSelectedImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };

  return (
    <Formik
      initialValues={{ message: "" }}
      validationSchema={Yup.object({
        message: Yup.string().required().min(1).max(255),
      })}
      onSubmit={(values, actions) => {
        if (
          typeof selectedImages !== "undefined" &&
          selectedImages.length > 0
        ) {
          const formData = new FormData();
          formData.append("image", selectedImages);
          fetch("http://localhost:4000/image", {
            method: "POST",
            body: formData,
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error("Network response not ok");
              }
              return response.json();
            })
            .then((data) => {
              const message = {
                to: userid,
                from: null,
                content: values.message.concat(" ", data["filename"]),
              };
              socket.emit("dm", message);
              if (message.content == null || message.content.trim() === "") {
              } else {
                setMessages((messages) => [message, ...messages]);
              }
              actions.resetForm();
            })
            .catch((error) => {
              console.error("Error uploading image:", error);
            });
          setSelectedImage(null);
        } else {
          const message = { to: userid, from: null, content: values.message };
          socket.emit("dm", message);
          if (message.content == null || message.content.trim() === "") {
          } else {
            setMessages((messages) => [message, ...messages]);
          }
          actions.resetForm();
        }
      }}
    >
      <HStack bg={bg} className="chat-box" as={Form} w="100%" px="1.4rem">
        {typeof selectedImages !== "undefined" && selectedImages.length > 0 && (
          <div className="image-preview-container" style={{ background: bg }}>
            {selectedImages.map((image, index) => (
              <div key={index} className="image-preview">
                <img
                  alt="not found"
                  src={URL.createObjectURL(image)}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                  }}
                />
                <Button
                  onClick={() => handleRemoveImage(index)}
                  backgroundColor="rgb(55, 151, 240)"
                  color={"#fff"}
                  w={"80px"}
                  fontWeight={400}
                  fontSize={"14px"}
                >
                  Remove
                </Button>
                {/* <button onClick={() => handleRemoveImage(index)}>Remove</button> */}
              </div>
            ))}
          </div>
        )}
        <Field name="message" as={CustomInputComponent} />
        <label for="image-upload" className="image-upload-button">
          <input
            id="image-upload"
            name="image"
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
          />
          <Icon className="image-icon" as={ImageIcon} />
        </label>
        <Button
          type="submit"
          backgroundColor="rgb(55, 151, 240)"
          marginBottom={"3px"}
          height={"45px"}
          color={"#fff"}
        >
          Send
        </Button>
      </HStack>
    </Formik>
  );
};

export default ChatBox;
