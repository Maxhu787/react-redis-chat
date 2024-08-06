import {
  HStack,
  VStack,
  Heading,
  Button,
  Tab,
  TabList,
  Text,
  Divider,
  useDisclosure,
  useColorModeValue,
  Icon,
  Link,
  AvatarBadge,
  Avatar,
  AvatarGroup,
} from "@chakra-ui/react";
import { React, useContext } from "react";
import { FriendContext } from "../../pages/HomePage";
import { GroupsContext } from "../../pages/HomePage";
import { AccountContext } from "../../components/AccountContext";
import { ThemeContext } from "../ThemeContext";
import AddFriendModal from "../AddFriendModal";
import CreateGroupModal from "../CreateGroupModal";
import socket from "../../socket";
import { Link as ReactRouterLink, useNavigate } from "react-router-dom";
import { getThemeStyles } from "../colorTheme";
import { SettingsIcon } from "@chakra-ui/icons";
import { motion } from "framer-motion";
// import { ChatIcon } from "@chakra-ui/icons";
import CreateGroupIcon from "../../assets/svg/CreateGroupIcon";
import AddUserIcon from "../../assets/svg/AddUserIcon";

const container = {
  hidden: { opacity: 1, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};
const Sidebar = () => {
  const { friendList } = useContext(FriendContext);
  const { groups } = useContext(GroupsContext);

  const { user } = useContext(AccountContext);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isCreateGroupModalOpen,
    onOpen: onCreateGroupModalOpen,
    onClose: onCreateGroupModalClose,
  } = useDisclosure();
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const borderColor = useColorModeValue(theme.lightBorder, theme.darkBorder);
  const textColor = useColorModeValue(theme.darkText, theme.lightText);
  const navigate = useNavigate();

  const bg = (connected) => {
    let color = "";
    if (connected) {
      color = "green.500";
    } else {
      color = "red.500";
    }
    if (connected === "false") {
      color = "red.500";
    }
    return color;
  };

  const handleLogout = () => {
    fetch("http://localhost:4000/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .catch((err) => {
        alert(err);
        return;
      })
      .then((res) => {
        if (!res || !res.ok || res.status >= 400) {
          return;
        }
        navigate("/");
      });
  };

  return (
    <>
      <VStack
        py="1.4rem"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0",
        }}
        height={"100%"}
      >
        <HStack
          style={{ flex: "1" }}
          borderBottom="2px solid"
          borderColor={borderColor}
          paddingBottom={"20px"}
          justify="space-evenly"
          w="100%"
        >
          <Heading size="sm">TCSN • infdev</Heading>
          <HStack>
            <Button onClick={onOpen}>
              <Icon
                height={"16px"}
                width={"16px"}
                color={textColor}
                as={AddUserIcon}
              />
            </Button>
            <Button onClick={onCreateGroupModalOpen}>
              <Icon
                height={"21px"}
                width={"21px"}
                color={textColor}
                as={CreateGroupIcon}
              />
            </Button>
          </HStack>
        </HStack>
        <VStack w="100%" style={{ flex: "19" }} as={TabList}>
          {friendList.length === 0 ? (
            <>
              <Divider />
              Having problems loading data?
              <button
                style={{
                  padding: "10px 20px",
                  border: "solid 2px",
                  borderColor: borderColor,
                  borderRadius: "12px",
                  marginTop: "12px",
                }}
                onClick={() => {
                  socket.emit("fetch_data");
                }}
              >
                refetch data!
              </button>
            </>
          ) : (
            <motion.div
              style={{ width: "100%" }}
              variants={container}
              initial="hidden"
              animate="visible"
            >
              {friendList.map((friend) => (
                <HStack
                  padding={"12px"}
                  w="100%"
                  as={Tab}
                  _selected={{
                    borderBottom: "solid 2px",
                    borderColor: theme.primaryDark,
                    color: theme.primaryDark,
                  }}
                  key={`friend:${friend}`}
                >
                  <motion.div variants={item}>
                    <HStack>
                      <Link as={ReactRouterLink} to={`/${friend.username}`}>
                        <Avatar
                          name={friend.username}
                          bg={theme.primaryDark}
                          size={"sm"}
                        >
                          <AvatarBadge
                            boxSize="1.25em"
                            bg={bg(friend.connected)}
                          />
                        </Avatar>
                      </Link>
                      <Text>{friend.username}</Text>
                    </HStack>
                  </motion.div>
                </HStack>
              ))}
            </motion.div>
          )}
          <Divider />
          <Heading fontSize={"18px"}>Groups</Heading>
          {groups.length === 0 ? (
            <>
              <Divider />
              No Groups
              {/* <button
                style={{
                  padding: "10px 20px",
                  border: "solid 2px",
                  borderColor: borderColor,
                  borderRadius: "12px",
                  marginTop: "12px",
                }}
                onClick={() => {
                  socket.emit("fetch_data");
                }}
              >
                refetch data!
              </button> */}
            </>
          ) : (
            <motion.div
              style={{ width: "100%" }}
              variants={container}
              initial="hidden"
              animate="visible"
            >
              {groups.map((group) => (
                <HStack
                  padding={"12px"}
                  w="100%"
                  as={Tab}
                  _selected={{
                    borderBottom: "solid 2px",
                    borderColor: theme.primaryDark,
                    color: theme.primaryDark,
                  }}
                  key={`group:${group}`}
                >
                  <motion.div variants={item}>
                    <HStack>
                      <AvatarGroup size={"sm"} max={2}>
                        {group.members.map((member) => (
                          <Avatar
                            name={member}
                            // src=""
                            bg={theme.primaryDark}
                          />
                        ))}
                        {/* 
                        <Avatar name="test">
                          <AvatarBadge
                            boxSize="1.25em"
                            bg={"green.500"}
                            // bg={bg(friend.connected)}
                          />
                        </Avatar>
                        ;
                        
                        <Avatar
                          name="Segun Adebayo"
                          src="https://bit.ly/sage-adebayo"
                        /> */}
                      </AvatarGroup>
                      <Text>{group.members.join(", ")}</Text>
                    </HStack>
                  </motion.div>
                </HStack>
              ))}
            </motion.div>
          )}
        </VStack>
        <HStack
          style={{ flex: "1", paddingTop: "20px", marginBottom: "-22px" }}
          borderTop="2px solid"
          borderColor={borderColor}
          justify="space-evenly"
          w="100%"
          p={"20px"}
        >
          <HStack>
            <Link as={ReactRouterLink} to={`/${user.username}`}>
              <Avatar name={user.username} bg={theme.primaryDark} size={"sm"}>
                <AvatarBadge boxSize="1.25em" bg="green.500" />
              </Avatar>
            </Link>
            <Text fontSize={"16px"}>{user.username}</Text>
          </HStack>
          <Button
            onClick={() => {
              navigate("/settings");
            }}
            p={"2px"}
          >
            <Icon height={"22px"} width={"22px"} as={SettingsIcon} />
          </Button>
          <Button
            backgroundColor={theme.primaryDark}
            color={theme.lightText}
            onClick={handleLogout}
            _hover={{ bg: theme.primaryLight, cursor: "pointer" }}
            _active={{ bg: "#777", cursor: "pointer" }}
          >
            Logout
          </Button>
        </HStack>
      </VStack>
      <AddFriendModal isOpen={isOpen} onClose={onClose} />
      <CreateGroupModal
        isOpen={isCreateGroupModalOpen}
        onClose={onCreateGroupModalClose}
      />
    </>
  );
};

export default Sidebar;
