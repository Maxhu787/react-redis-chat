import {
  TabPanel,
  TabPanels,
  Text,
  VStack,
  HStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { useContext, useEffect, useRef } from "react";
import { FriendContext, MessagesContext } from "../../pages/HomePage";
import ChatBox from "../ChatBox";

const Chat = ({ userid }) => {
  const { friendList } = useContext(FriendContext);
  const { messages } = useContext(MessagesContext);
  const bottomDiv = useRef(null);
  const messageSentBg = useColorModeValue(
    "rgb(55, 151, 240)",
    "rgb(55, 151, 240)",
  );
  const messageSentColor = useColorModeValue("#fff", "#fff");
  const messageReceiveBg = useColorModeValue(
    "rgb(239, 239, 239)",
    "rgb(38, 38, 38)",
  );
  const messageReceiveColor = useColorModeValue("#000", "#fff");
  const bg = useColorModeValue("#fff", "#000");
  const borderColor = useColorModeValue(
    "rgb(214, 214, 214)",
    "rgb(34, 34, 34)",
  );

  useEffect(() => {
    const ele = document.querySelector("#test");
    if (ele) ele.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    // bottomDiv.current?.scrollIntoView({ behavior: "smooth" });
    if (bottomDiv.current) {
      bottomDiv.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, friendList]);
  /*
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
  */

  return friendList.length > 0 ? (
    <VStack bg={bg} spacing={0} h="100%" justify="end">
      <HStack
        fontSize="lg"
        padding={"12px"}
        bg={bg}
        borderBottom="2px solid"
        borderColor={borderColor}
        justify="left"
        w="100%"
      >
        <Text marginLeft={"12px"} size="sm">
          Chat
        </Text>
      </HStack>
      <TabPanels h={"100%"} overflowY="scroll">
        {friendList.map((friend) => (
          <VStack
            bg={bg}
            flexDir="column-reverse"
            as={TabPanel}
            key={`chat:${friend.username}`}
          >
            <div id="test" ref={bottomDiv} />
            {messages
              .filter(
                (msg) => msg.to === friend.userid || msg.from === friend.userid,
              )
              .map((message, index, arr) => {
                const previousMessage = arr[index + 1];
                const nextMessage = arr[index - 1];

                const messageStyle =
                  message.to !== friend.userid
                    ? !previousMessage || previousMessage.to === friend.userid
                      ? "messageReceiveFirst"
                      : !nextMessage || nextMessage.to === friend.userid
                        ? "messageReceiveLast"
                        : "messageReceive"
                    : !previousMessage || previousMessage.to !== friend.userid
                      ? "messageSentFirst"
                      : !nextMessage || nextMessage.to !== friend.userid
                        ? "messageSentLast"
                        : "messageSent";

                return (
                  <Text
                    key={`msg:${friend.username}.${index}`}
                    maxW="50%"
                    fontSize="15px"
                    bg={
                      message.to === friend.userid
                        ? messageSentBg
                        : messageReceiveBg
                    }
                    color={
                      message.to === friend.userid
                        ? messageSentColor
                        : messageReceiveColor
                    }
                    borderRadius="18px"
                    p="7px 12px"
                    margin="0 !important"
                    borderTopLeftRadius={
                      messageStyle === "messageReceiveLast" ||
                      messageStyle === "messageReceive"
                        ? "4px"
                        : ""
                    }
                    borderBottomLeftRadius={
                      messageStyle === "messageReceiveFirst" ||
                      messageStyle === "messageReceive"
                        ? "4px"
                        : ""
                    }
                    borderTopRightRadius={
                      messageStyle === "messageSentLast" ||
                      messageStyle === "messageSent"
                        ? "4px"
                        : ""
                    }
                    borderBottomRightRadius={
                      messageStyle === "messageSentFirst" ||
                      messageStyle === "messageSent"
                        ? "4px"
                        : ""
                    }
                    m={
                      message.to === friend.userid
                        ? "0 0 0px auto !important"
                        : "0 auto 0 0 !important"
                    }
                  >
                    {message.content}
                  </Text>
                );
              })}
          </VStack>
        ))}
      </TabPanels>
      <ChatBox userid={userid} />
    </VStack>
  ) : (
    <VStack
      justify="center"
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
};

export default Chat;
