import {
  Tabs,
  TabList,
  Tab,
  Text,
  useColorModeValue,
  HStack,
  VStack,
  Heading,
  Container,
  Divider,
  IconButton,
  TabIndicator,
} from "@chakra-ui/react";
import React, { useContext } from "react";
import { ThemeContext } from "../../components/ThemeContext";
import { themeStylesList, getThemeStyles } from "../../components/colorTheme";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

const SettingsPage = () => {
  const { currentTheme, setCurrentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const messageSentBg = useColorModeValue(theme.primaryDark, theme.primaryDark);
  const messageSentColor = useColorModeValue(theme.lightText, theme.lightText);
  const messageReceiveBg = useColorModeValue(
    theme.secondaryLight,
    theme.secondaryDark,
  );
  const messageReceiveColor = useColorModeValue(
    theme.darkText,
    theme.lightText,
  );
  const navigate = useNavigate();
  const bg = useColorModeValue(theme.lightBackground, theme.darkBackground);
  const borderColor = useColorModeValue(theme.lightBorder, theme.darkBorder);

  const messages = [
    {
      to: "friend",
      from: "user",
      content: "hi 👋",
    },
    {
      to: "user",
      from: "friend",
      content: "hello there",
    },
    {
      to: "friend",
      from: "user",
      content: "nice chat app!",
    },
    {
      to: "friend",
      from: "user",
      content: "This theme looks cool 😎",
    },
    {
      to: "user",
      from: "friend",
      content: "yessirrr 😉",
    },
  ];

  return (
    <Container
      // h={"100vh"}
      bg={bg}
      marginTop={"24px"}
      borderRadius={"12px"}
      p={"20px"}
      className="settings-page"
      border={"solid 2px"}
      borderColor={borderColor}
    >
      <HStack>
        <IconButton
          onClick={() => {
            navigate("/home");
          }}
          bg={theme.primaryDark}
          aria-label="Search database"
          borderRadius={"30px"}
          icon={<ArrowBackIcon />}
        />
        <Heading marginLeft={"12px"}>Settings</Heading>
      </HStack>
      <Divider />
      <Tabs
        onChange={(index) => {
          setCurrentTheme(themeStylesList[index]);
          localStorage.setItem("localTheme", themeStylesList[index]);
        }}
        variant={"unstyled"}
        isFitted
        index={themeStylesList.indexOf(currentTheme)}
      >
        <VStack borderRadius={"16px"} bg={bg} p={"20px"} flexDir="column">
          {messages
            .filter((msg) => msg.to === "friend" || msg.from === "friend")
            .map((message, index, arr) => {
              const previousMessage = arr[index + 1];
              const nextMessage = arr[index - 1];
              const messageStyle =
                message.to !== "friend"
                  ? !previousMessage || previousMessage.to === "friend"
                    ? "messageReceiveFirst"
                    : !nextMessage || nextMessage.to === "friend"
                      ? "messageReceiveLast"
                      : "messageReceive"
                  : !previousMessage || previousMessage.to !== "friend"
                    ? "messageSentFirst"
                    : !nextMessage || nextMessage.to !== "friend"
                      ? "messageSentLast"
                      : "messageSent";
              return (
                <Text
                  key={`msg:${index}`}
                  maxW="30vw"
                  // maxW={"50%"}
                  fontSize="15px"
                  // as={motion.div}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ overflowWrap: "break-word" }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                  bg={
                    message.to === "friend" ? messageSentBg : messageReceiveBg
                  }
                  color={
                    message.to === "friend"
                      ? messageSentColor
                      : messageReceiveColor
                  }
                  borderRadius="16px"
                  p="7px 12px"
                  margin="0 !important"
                  borderTopLeftRadius={
                    messageStyle === "messageReceiveFirst" ||
                    messageStyle === "messageReceive"
                      ? "4px"
                      : ""
                  }
                  borderBottomLeftRadius={
                    messageStyle === "messageReceiveLast" ||
                    messageStyle === "messageReceive"
                      ? "4px"
                      : ""
                  }
                  borderTopRightRadius={
                    messageStyle === "messageSentFirst" ||
                    messageStyle === "messageSent"
                      ? "4px"
                      : ""
                  }
                  borderBottomRightRadius={
                    messageStyle === "messageSentLast" ||
                    messageStyle === "messageSent"
                      ? "4px"
                      : ""
                  }
                  m={
                    message.to === "friend"
                      ? "0 0 0px auto !important"
                      : "0 auto 0 0 !important"
                  }
                >
                  {message.content}
                </Text>
              );
            })}
        </VStack>
        <HStack as={TabList}>
          {themeStylesList.map((theme) => (
            <HStack padding={"12px"} w="100%" as={Tab} key={`theme:${theme}`}>
              <Text>{theme}</Text>
            </HStack>
          ))}
        </HStack>
        <TabIndicator
          mt="-1.5px"
          height="2px"
          bg={theme.primaryDark}
          borderRadius="1px"
        />
      </Tabs>
    </Container>
  );
};

export default SettingsPage;
