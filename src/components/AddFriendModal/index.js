import {
  Button,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useColorModeValue,
} from "@chakra-ui/react";
import TextField from "../TextField";
import { Form, Formik } from "formik";
import socket from "../../socket";
import { useState } from "react";
import { useCallback } from "react";
import { FriendContext } from "../../pages/HomePage/";
import { useContext } from "react";
import { getThemeStyles } from "../colorTheme";
import { ThemeContext } from "../ThemeContext";
const Yup = require("yup");

const AddFriendModal = ({ isOpen, onClose }) => {
  const [error, setError] = useState("");
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const closeModal = useCallback(() => {
    setError("");
    onClose();
  }, [onClose]);
  const { setFriendList } = useContext(FriendContext);
  const bg = useColorModeValue(theme.lightBackground, theme.darkBackground);

  return (
    <Modal isOpen={isOpen} onClose={closeModal} isCentered>
      <ModalOverlay />
      <ModalContent bg={bg}>
        <ModalHeader>Add a friend</ModalHeader>
        <ModalCloseButton />
        <Formik
          validateOnChange={false}
          validateOnBlur={false}
          initialValues={{ friendName: "" }}
          validationSchema={Yup.object({
            friendName: Yup.string()
              .required("username required")
              .min(2, "invalid username")
              .max(32, "invalid username"),
          })}
          onSubmit={(values) => {
            socket.emit(
              "add_friend",
              values.friendName,
              ({ errorMsg, done, newFriend }) => {
                if (done) {
                  setFriendList((c) => [newFriend, ...c]);
                  closeModal();
                  return;
                }
                setError(errorMsg);
              },
            );
          }}
        >
          <Form>
            <ModalBody>
              <Heading as="p" color="red.300" textAlign="center" fontSize="sm">
                {error}
              </Heading>
              <TextField
                name="friendName"
                type="text"
                label="Friend's name"
                placeholder="Enter friend's username"
                // minLength={2}
                // maxLength={32}
                autoComplete="off"
                autoCapitalize="off"
                helper="Ask them to create one :)"
              />
            </ModalBody>
            <ModalFooter>
              <Button
                type="submit"
                bg={theme.primaryDark}
                borderRadius={"180px"}
                color={theme.lightText}
              >
                Submit
              </Button>
            </ModalFooter>
          </Form>
        </Formik>
      </ModalContent>
    </Modal>
  );
};

export default AddFriendModal;
