import { ChatIcon } from "@chakra-ui/icons";
import {
  HStack,
  VStack,
  Heading,
  Button,
  TabList,
  Tab,
  Text,
  Circle,
  Divider,
  useDisclosure,
  useColorModeValue,
} from "@chakra-ui/react";
import { React, useContext } from "react";
import { FriendContext } from "../../pages/HomePage";
import { AccountContext } from "../../components/AccountContext";
import { ThemeContext } from "../ThemeContext";
import AddFriendModal from "../AddFriendModal";
import socket from "../../socket";
import { useNavigate } from "react-router-dom";
import { getThemeStyles } from "../colorTheme";

const Sidebar = () => {
  const { friendList } = useContext(FriendContext);
  const { user } = useContext(AccountContext);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const borderColor = useColorModeValue(theme.lightBorder, theme.darkBorder);

  const navigate = useNavigate();

  const bg = (connected) => {
    let color = "";
    if (connected) {
      color = "green.700";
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
          <Heading size="sm">Logged in as {user.username}</Heading>
          <Button onClick={onOpen}>
            <ChatIcon />
          </Button>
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
            friendList.map((friend) => (
              <HStack
                padding={"12px"}
                w="100%"
                as={Tab}
                key={`friend:${friend}`}
              >
                <Circle bg={bg(friend.connected)} w="14px" h="14px" />
                <Text>{friend.username}</Text>
              </HStack>
            ))
          )}
        </VStack>
        <HStack
          style={{ flex: "1", paddingTop: "20px", marginBottom: "-22px" }}
          borderTop="2px solid"
          borderColor={borderColor}
          paddingBottom={"20px"}
          justify="space-evenly"
          w="100%"
        >
          <Heading size="sm">TCSN • infdev</Heading>
          <Button
            backgroundColor={theme.primaryDark}
            color={theme.lightText}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </HStack>
      </VStack>
      <AddFriendModal isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default Sidebar;
