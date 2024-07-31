import { ChatIcon } from "@chakra-ui/icons";
import { HStack, VStack, Heading, Button, TabList, Tab, Text, Circle, useDisclosure, useColorModeValue } from "@chakra-ui/react";
import { useContext, useEffect } from "react";
import { FriendContext } from "../../pages/HomePage";
import { AccountContext } from "../../components/AccountContext";
import AddFriendModal from "../AddFriendModal";
import socket from "../../socket";

const Sidebar = () => {
  const { friendList } = useContext(FriendContext);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const borderColor = useColorModeValue('rgb(214, 214, 214)', 'rgb(34, 34, 34)')
  const { user } = useContext(AccountContext)

  useEffect(() => {
    socket.emit("fetch_data");

    // const interval = setInterval(() => {
    // socket.emit('fetch_data');
    // }, 5000);

    // return () => clearInterval(interval);
  }, [])

  const bg = (connected) => {
    var temp = ''
    if (connected) {
      temp = "green.700"
    } else {
      temp = "red.500"
    }
    if (connected === "false") {
      temp = "red.500"
    }
    return temp;
  }

  return (
    <>
      <VStack py="1.4rem" style={{"display": "flex", "flexDirection": "column", "gap": "0"}} height={"100%"}>
        <HStack style={{ "flex": "1" }} borderBottom="2px solid" borderColor={borderColor} paddingBottom={"20px"} justify="space-evenly" w="100%">
          <Heading size="sm">Logged in as {user.username}</Heading>
          <Button onClick={onOpen}>
            <ChatIcon />
          </Button>
        </HStack>
        <VStack w="100%" style={{ "flex": "19" }} as={TabList}>
          {friendList.length === 0 ? (
            <>
              Having problems loading data?
              <button style={{ padding: "10px 20px" }} onClick={() => {
                socket.emit("fetch_data");
              }}>refetch data!</button>
            </>
          ) : (
            friendList.map(friend => (
              <HStack padding={"12px"} w="100%" as={Tab} key={`friend:${friend}`}>
                <Circle bg={bg(friend.connected)}
                  w="14px"
                  h="14px"
                />
                <Text>{friend.username}</Text>
              </HStack>
            ))
          )}
        </VStack>
        <HStack style={{ "flex": "1", "paddingTop": "20px", "marginBottom": "-22px"}} borderTop="2px solid" borderColor={borderColor} paddingBottom={"20px"} justify="space-evenly" w="100%">
          <Heading size="sm">TCSN • infdev</Heading>
        </HStack>
      </VStack>
      <AddFriendModal isOpen={isOpen} onClose={onClose} />
    </>
  )
}

export default Sidebar;