import { TabPanel, TabPanels, Text, VStack } from "@chakra-ui/react";
import { useContext } from "react";
import { FriendContext, MessagesContext } from "../../pages/HomePage";
import ChatBox from "../ChatBox";

const Chat = ({ userid }) => {
  const { friendList } = useContext(FriendContext);
  const { messages } = useContext(MessagesContext);
  return friendList.length > 0 ? (
    <VStack h="100%" justify="end">
      <TabPanels overflowY="scroll">
        {friendList.map(friend => (
          <VStack flexDir="column-reverse" 
            as={TabPanel} 
            key={`chat:${friend.username}`}
            w="100%"  
          >
            {messages
              .filter(
                msg => msg.to === friend.userid || msg.from === friend.userid
              )
              .map((message, index) => (
                <Text
                  key={`msg:${friend.username}.${index}`}
                  fontSize='lg'
                >
                  {message.content}
                </Text>
              ))}
          </VStack>
        ))}
      </TabPanels>
      <ChatBox userid={userid} />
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