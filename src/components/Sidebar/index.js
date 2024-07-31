import { ChatIcon } from "@chakra-ui/icons";
import { HStack, VStack, Heading, Button, Divider, TabList, Tab, Text, Circle, useDisclosure } from "@chakra-ui/react";
import { useContext, useEffect } from "react";
import { FriendContext } from "../../pages/HomePage";
import AddFriendModal from "../AddFriendModal";
import socket from "../../socket";

const Sidebar = () => {
  const { friendList } = useContext(FriendContext);
  const { isOpen, onOpen, onClose } = useDisclosure();


  // useEffect(() => {
      // socket.emit("fetch_data");

    // const interval = setInterval(() => {
    //   socket.emit('fetch_data');
    // }, 5000);

    // return () => clearInterval(interval);
  // }, [])

  return (
    <>
      <VStack py="1.4rem">
        <HStack justify="space-evenly" w="100%">
          <Heading size="sm">TCSN • infdev</Heading>
          <Button onClick={onOpen}>
            <ChatIcon/>
          </Button>
        </HStack>
        <Divider/>
        <VStack as={TabList}>
          {friendList.length === 0 ? (
            <>
            Having problems loading data?
              <button style={{padding: "10px 20px"}} onClick={() => {
                socket.emit("fetch_data");
              }}>refetch data!</button>
            </>
          ) : (
            friendList.map(friend => (
              <HStack as={Tab} key={`friend:${friend}`}>
                <Circle bg={friend.connected === 'true' ? "green.700" : "red.500"} 
                  w="14px"
                  h="14px"
                />
                <Text>{friend.username}</Text>
              </HStack>
            ))
          )}
        </VStack>
      </VStack>
      <AddFriendModal isOpen={isOpen} onClose={onClose} />
    </>
  )
}

export default Sidebar;