import { ChatIcon } from "@chakra-ui/icons";
import { HStack, VStack, Heading, Button, Divider, TabList, Tab, Text, Circle } from "@chakra-ui/react";
import { useContext } from "react";
import { FriendContext } from "../../pages/HomePage";

const Sidebar = () => {
  const { friendList, setFriendList } = useContext(FriendContext);

  return (
    <VStack py="1.4rem">
      <HStack justify="space-evenly" w="100%">
        <Heading size="md">Add Friend</Heading>
        <Button>
          <ChatIcon/>
        </Button>
      </HStack>
      <Divider/>
      <VStack as={TabList}>
        {friendList.map(friend => (
          <HStack as={Tab}>
            <Circle bg={friend.connected ? "green.700" : "red.500"} 
              w="20px" 
              h="20px" 
            />
            <Text>{friend.username}</Text> 
          </HStack>
        ))}
      </VStack>
    </VStack>
  )
}

export default Sidebar;