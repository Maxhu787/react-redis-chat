import { TabPanel, TabPanels, Text, VStack } from "@chakra-ui/react";
import { useContext, useEffect, useRef } from "react";
import { FriendContext, MessagesContext } from "../../pages/HomePage";
import ChatBox from "../ChatBox";

const Chat = ({ userid }) => {
  const { friendList } = useContext(FriendContext);
  const { messages } = useContext(MessagesContext);
  const bottomDiv = useRef(null);

  useEffect(() => {
    bottomDiv.current?.scrollIntoView();
  })

  const renderMessageTextWithImages = (text) => {
    const imageUrlRegex = /(https?:\/\/\S+\.(?:gif|png|jpe?g|webp))/gi;
    const textParts = text.split(imageUrlRegex);

    return textParts.map((part, index) => {
      if (part.match(imageUrlRegex)) {
        return <a href={part} target="_blank" rel="noreferrer noopener"><img key={index} src={part} alt="Uploaded" /></a>;
      } else {
        return <span key={index}>{part}</span>;
      }
    });
  }

  return friendList.length > 0 ? (
    <VStack h="100%" justify="end">
      <TabPanels overflowY="scroll" marginTop="55px">
        {friendList.map(friend => (
          <VStack flexDir="column-reverse" 
            as={TabPanel} 
            key={`chat:${friend.username}`}
            w="100%"  
          >
            <div ref={bottomDiv}/>
            {messages
              .filter(
                msg => msg.to === friend.userid || msg.from === friend.userid
              )
              .map((message, index) => (
                <Text
                  maxW="50%"
                  key={`msg:${friend.username}.${index}`}
                  fontSize='lg'
                  bg={message.to === friend.userid ? "blue.100" : "gray.100"}
                  color="gray.800"
                  borderTopLeftRadius={message.to === friend.userid ? "20px !important" : "4px !important"}
                  borderBottomRightRadius={message.to === friend.userid ? "4px !important" : "20px !important"}
                  borderRadius="20px"
                  p="0.5rem 1rem"
                  m={message.to === friend.userid ? "1rem 0 0 auto !important" : "1rem auto 0 0 !important"}
                >
                  {renderMessageTextWithImages(message.content)}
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