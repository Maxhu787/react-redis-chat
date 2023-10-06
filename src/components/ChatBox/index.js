import { Button, HStack, Input } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik"
import * as Yup from "yup";
import socket from "../../socket";
import { useContext } from "react";
import { MessagesContext } from "../../pages/HomePage";

const ChatBox = ({ userid }) => {
  const {messages, setMessages} = useContext(MessagesContext);

  return (
    <Formik initialValues={{message: ""}}
      validationSchema={Yup.object({
        message: Yup.string().required().min(1).max(255),
      })}
      onSubmit={(values, actions) => {
        const message = { to: userid, from: null, content: values.message}
        socket.emit("dm", message);
        setMessages(messages => [message, ...messages]);
        console.log(messages)
        actions.resetForm();
      }}
    >
      <HStack as={Form} w="100%" pb="1.4rem" px="1.4rem">
      <Input as={Field} 
        name="message" 
        placeholder="Type in your message"
        size="lg"
        autoComplete="off"
      />
      <Button type="submit" size="lg" colorScheme="teal">
        Send
      </Button>
    </HStack>
    </Formik>
  )
}

export default ChatBox