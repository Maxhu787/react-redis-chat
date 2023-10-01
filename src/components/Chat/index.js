import { TabPanel, TabPanels, Text, VStack } from "@chakra-ui/react";
import { useContext } from "react";
import { FriendContext } from "../../pages/HomePage";

const Chat = () => {
  const {friendList} = useContext(FriendContext);

  return friendList.length > 0 ? (
    <VStack>
      <TabPanels>
        <TabPanel>friend 1</TabPanel>
        <TabPanel>friend 2</TabPanel>
      </TabPanels>
    </VStack>
  ) : (
      <VStack justify="center" 
        pt="5rem" 
        w="100%" 
        textAlign="center" 
        fontSize="lg"
      >
        <TabPanels>
          <TabPanel>
            <Text>No Friends. Click add friend to start chatting.</Text>
          </TabPanel>
        </TabPanels>
      </VStack>
  );
}

export default Chat;