import React, { useEffect, createContext, useState, useContext } from "react";
import "./styles.scss";
import { Grid, GridItem, Tabs, useColorModeValue } from "@chakra-ui/react";
import Sidebar from "../../components/Sidebar";
import Chat from "../../components/Chat";
import useSocketSetup from "./useSocketSetup";
import { getThemeStyles } from "../../components/colorTheme";
import { ThemeContext } from "../../components/ThemeContext";

export const FriendContext = createContext();
export const MessagesContext = createContext();

const HomePage = () => {
  const [friendList, setFriendList] = useState([]);
  const [messages, setMessages] = useState([]);
  const [friendIndex, setFriendIndex] = useState(0);
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const bg = useColorModeValue(theme.lightBackground, theme.darkBackground);
  const borderColor = useColorModeValue(theme.lightBorder, theme.darkBorder);
  useSocketSetup(setFriendList, setMessages);
  useEffect(() => {
    document.title = "TCSN";
  }, []);

  return (
    <FriendContext.Provider value={{ friendList, setFriendList }}>
      <Grid
        templateColumns="repeat(10, 1fr)"
        // templateColumns={"300px 1fr"}
        h="100vh"
        as={Tabs}
        bg={theme.primaryLight}
        onChange={(index) => setFriendIndex(index)}
      >
        <GridItem
          // w="300px"
          colSpan={3}
          bg={bg}
          border="2px solid"
          borderColor={borderColor}
        >
          <Sidebar />
        </GridItem>
        <GridItem colSpan={7} height={"100vh"} maxHeight="100vh">
          <MessagesContext.Provider value={{ messages, setMessages }}>
            <Chat
              tabIndex={friendIndex}
              userid={friendList[friendIndex]?.userid}
            />
          </MessagesContext.Provider>
        </GridItem>
      </Grid>
    </FriendContext.Provider>
  );
};

export default HomePage;
