import { Button, HStack, Input } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik"
import * as Yup from "yup";
import socket from "../../socket";
import { useContext } from "react";
import { MessagesContext } from "../../pages/HomePage";
import ImageIcon from '@rsuite/icons/legacy/Image';
import { Icon } from '@chakra-ui/react';
import { useState } from 'react';
import './styles.scss';

const ChatBox = ({ userid }) => {
  const {setMessages} = useContext(MessagesContext);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <Formik initialValues={{message: ""}}
      validationSchema={Yup.object({
        message: Yup.string().required().min(1).max(255),
      })}
      onSubmit={(values, actions) => {
        if (selectedImage) {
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
              const message = { to: userid, from: null, content: values.message.concat(" ", data['filename']) }
              socket.emit("dm", message);
              if (message.content == null || message.content.trim() === '') {
              } else {
                setMessages(messages => [message, ...messages]);
              }
              actions.resetForm();
            })
            .catch(error => {
              console.error('Error uploading image:', error);
            });
          setSelectedImage(null)
        } else {
          const message = { to: userid, from: null, content: values.message}
          socket.emit("dm", message);
          if (message.content == null || message.content.trim() === '') {
          } else {
            setMessages(messages => [message, ...messages]);
          }
          actions.resetForm();
        }
      }}
    >
      <HStack className="chat-box" as={Form} w="100%" pb="1.4rem" px="1.4rem">
        {selectedImage && (
        <div className='image-preview'>
          <img
            alt="not found"
            width={"250px"}
            src={URL.createObjectURL(selectedImage)}
          />
          <button onClick={() => setSelectedImage(null)}>Remove</button>
        </div>
      )}
      <Input as={Field} 
        name="message" 
        placeholder="Type in your message"
        // size="lg"
        fontSize="15px"
        autoComplete="off"
      />
      <label for="image-upload" className="image-upload-button">
        <input id="image-upload" 
          name="image" 
          type="file" 
          accept="image/*" 
          onChange={(event) => {
            setSelectedImage(event.target.files[0]);
          }} 
        />
        {/* <Icon className="image-icon" as={ImageIcon} /> */}
      </label>
      <Button type="submit" size="sm" colorScheme="teal">
        Send
      </Button>
    </HStack>
    </Formik>
  )
}

export default ChatBox