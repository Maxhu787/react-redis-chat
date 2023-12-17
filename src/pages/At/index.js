import { Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { useState } from "react";
// const data = require('./message_1.json');
const data = require("./temp.json")
const At = () => {
  const messageSentBg = useColorModeValue('rgb(55, 151, 240)', 'rgb(55, 151, 240)')
  const messageSentColor = useColorModeValue('#fff', '#fff')
  const messageReceiveBg = useColorModeValue('rgb(239, 239, 239)', 'rgb(38, 38, 38)')
  const messageReceiveColor = useColorModeValue('#000', '#fff')

  const { messages } = data
  // const renderMessageTextWithImages = (text) => {
  //   const imageUrlRegex = /(https?:\/\/\S+\.(?:gif|png|jpe?g|webp))/gi;
  //   const textParts = text.split(imageUrlRegex);

  //   return textParts.map((part, index) => {
  //     if (part.match(imageUrlRegex)) {
  //       return <a href={part} target="_blank" rel="noreferrer noopener"><img key={index} src={part} alt="Uploaded" /></a>;
  //     } else {
  //       return <span key={index}>{part}</span>;
  //     }
  //   });
  // }
  const decoder = new TextDecoder('utf-8');

  const decodeString = (str) => {
    return decoder.decode(
      new Uint8Array(str.split('').map((s) => s.charCodeAt(0)))
    );
  }

  const stringToUnicode = (str) => {
    let unicodeString = "";
    for (let i = 0; i < str.length; i++) {
      const charCode = str.charCodeAt(i).toString(16);
      unicodeString += "\\u" + "0".repeat(4 - charCode.length) + charCode;
    }
    return unicodeString
  }
  // console.log(data)
  return (
    <VStack h="100%" justify="end">
        <VStack flexDir="column-reverse"
          key={`chat`}
          w="100%"
        >
          {messages.map((message, index) => (
            <li key={index}>{message.content.split("")[0]}</li>
          ))
          }
          {/*messages
          .map((message, index) => (
              <Text
                maxW="50%"
                key={`msg:at.${index}`}
                fontSize="15px"
                bg={message.sender_name === "\u00e8\u0083\u00a1\u00e5\u0087\u00b1\u00e7\u00bf\u0094" ? messageSentBg : messageReceiveBg}
                color={message.sender_name === "\u00e8\u0083\u00a1\u00e5\u0087\u00b1\u00e7\u00bf\u0094" ? messageSentColor : messageReceiveColor}
                borderRadius="18px"
                p="7px 12px"
                margin="0 !important"
                m={message.sender_name === "\u00e8\u0083\u00a1\u00e5\u0087\u00b1\u00e7\u00bf\u0094" ? "0 0 0px auto !important" : "0 auto 0 0 !important"}
              >
              {message.content}
              {console.log(stringToUnicode(message.content))}
              {renderMessageTextWithImages(message.content)}
            </Text>
          ))*/}
        </VStack>
    </VStack>
  )
}

export default At