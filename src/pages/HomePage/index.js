import React, { useEffect, createContext, useState } from "react";
import "./styles.scss";
import { Grid, GridItem, Tabs, useColorModeValue } from "@chakra-ui/react";
import Sidebar from "../../components/Sidebar";
import Chat from "../../components/Chat";
import useSocketSetup from "./useSocketSetup";

export const FriendContext = createContext();
export const MessagesContext = createContext();

const HomePage = () => {
  const [friendList, setFriendList] = useState([]);
  const [messages, setMessages] = useState([]);
  const [friendIndex, setFriendIndex] = useState(0);
  const bg = useColorModeValue("#fff", "#000");
  const bInvert = useColorModeValue("#258AEA", "#258AEA");
  const borderColor = useColorModeValue(
    "rgb(214, 214, 214)",
    "rgb(34, 34, 34)",
  );
  useSocketSetup(setFriendList, setMessages);
  useEffect(() => {
    document.title = "TCSN";
  }, []);

  return (
    <FriendContext.Provider value={{ friendList, setFriendList }}>
      <Grid
        // templateColumns="repeat(10, 1fr)"
        templateColumns={"300px 1fr"}
        h="100vh"
        as={Tabs}
        onChange={(index) => setFriendIndex(index)}
        backgroundColor={bInvert}
      >
        <GridItem
          bg={bg}
          // colSpan="3"
          border="2px solid"
          borderColor={borderColor}
          borderRadius={"18px"}
          margin={"20px"}
        >
          <Sidebar />
        </GridItem>
        <GridItem
          // colSpan="7"
          height={"100vh"}
          maxHeight="100vh"
          borderRadius={"18px"}
        >
          <MessagesContext.Provider value={{ messages, setMessages }}>
            <Chat userid={friendList[friendIndex]?.userid} />
          </MessagesContext.Provider>
        </GridItem>
      </Grid>
    </FriendContext.Provider>
  );
};

export default HomePage;
