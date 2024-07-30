import { TabPanel, TabPanels, Text, VStack, HStack, useColorModeValue } from "@chakra-ui/react";
import { useContext, useEffect, useRef } from "react";
import { FriendContext, MessagesContext } from "../../pages/HomePage";
import ChatBox from "../ChatBox";

const Chat = ({ userid }) => {
  const { friendList } = useContext(FriendContext);
  const { messages } = useContext(MessagesContext);
  const bottomDiv = useRef(null);
  const messageSentBg = useColorModeValue('rgb(55, 151, 240)', 'rgb(55, 151, 240)')
  const messageSentColor = useColorModeValue('#fff', '#fff')
  const messageReceiveBg = useColorModeValue('rgb(239, 239, 239)', 'rgb(38, 38, 38)')
  const messageReceiveColor = useColorModeValue('#000', '#fff')
  const bg = useColorModeValue('#fff', '#000')
  const bg_secondary = useColorModeValue('#eee', '#333')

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
    <VStack spacing={0} h="100%" justify="end">
      <HStack
        fontSize="lg"
        padding={"12px"}
        bg={bg_secondary} justify="left" w="100%">
        <Text marginLeft={"12px"} size="sm">Chat</Text>
      </HStack>
      <TabPanels overflowY="scroll">
        {friendList.map(friend => (<>
          <VStack bg={bg} flexDir="column-reverse"
            as={TabPanel}
            key={`chat:${friend.username}`}
          >
            <div ref={bottomDiv} />
            {messages
              .filter(
                msg => msg.to === friend.userid || msg.from === friend.userid
              )
              .map((message, index) => (
                <Text
                  maxW="50%"
                  key={`msg:${friend.username}.${index}`}
                  fontSize="15px"
                  bg={message.to === friend.userid ? messageSentBg : messageReceiveBg}
                  color={message.to === friend.userid ? messageSentColor : messageReceiveColor}
                  // borderTopLeftRadius={message.to === friend.userid ? "20px !important" : "4px !important"}
                  // borderBottomRightRadius={message.to === friend.userid ? "4px !important" : "20px !important"}
                  borderRadius="18px"
                  p="7px 12px"
                  margin="0 !important"
                  m={message.to === friend.userid ? "0 0 0px auto !important" : "0 auto 0 0 !important"}
                >
                  {renderMessageTextWithImages(message.content)}
                </Text>
              ))}
          </VStack>
        </>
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