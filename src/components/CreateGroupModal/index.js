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
import { FriendContext, GroupsContext } from "../../pages/HomePage/";
import { useContext } from "react";
import { getThemeStyles } from "../colorTheme";
import { ThemeContext } from "../ThemeContext";
const Yup = require("yup");

const CreateGroupModal = ({ isOpen, onClose }) => {
  const [error, setError] = useState("");
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const closeModal = useCallback(() => {
    setError("");
    onClose();
  }, [onClose]);
  const { setFriendList } = useContext(FriendContext);
  const { setGroups } = useContext(GroupsContext);
  const bg = useColorModeValue(theme.lightBackground, theme.darkBackground);

  return (
    <Modal isOpen={isOpen} onClose={closeModal} isCentered>
      <ModalOverlay />
      <ModalContent bg={bg}>
        <ModalHeader>Create a group chat</ModalHeader>
        <ModalCloseButton />
        <Formik
          initialValues={{ groupMembers: "" }}
          validationSchema={Yup.object({
            groupMembers: Yup.string().required("required"),
            // .min(2, "invalid username")
            // .max(32, "invalid username"),
          })}
          onSubmit={(values) => {
            socket.emit(
              "create_group",
              values.groupMembers,
              ({ errorMsg, done, newGroupChat }) => {
                if (done) {
                  setGroups((g) => [newGroupChat, ...g]);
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
                name="groupMembers"
                type="text"
                label="Enter usernames"
                placeholder="Enter friend's username"
                // minLength={2}
                // maxLength={32}
                autoComplete="off"
                autoCapitalize="off"
                helper="(user, user, user)"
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

export default CreateGroupModal;
