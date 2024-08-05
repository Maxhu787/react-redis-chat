import {
  Text,
  useColorModeValue,
  HStack,
  VStack,
  Heading,
  Divider,
  IconButton,
  Avatar,
  Button,
} from "@chakra-ui/react";
import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../../components/ThemeContext";
import { getThemeStyles } from "../../components/colorTheme";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ProfilePage = () => {
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const navigate = useNavigate();
  const bg = useColorModeValue(theme.lightBackground, theme.darkBackground);
  const borderColor = useColorModeValue(theme.lightBorder, theme.darkBorder);
  const { username } = useParams();
  const [data, setData] = useState();
  useEffect(() => {
    fetch(`http://localhost:4000/api/user/${username}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .catch((err) => {
        return;
      })
      .then((res) => {
        if (!res || !res.ok || res.status >= 400) {
          return;
        }
        return res.json();
      })
      .then((data) => {
        setData(data);
      });
  }, [username]);
  return (
    <VStack
      bg={bg}
      h={"100vh"}
      borderRadius={"12px"}
      // p={"20px"}
      className="profile-page"
    >
      <HStack w={"100%"} p={"40px 40px 0px 40px"}>
        <IconButton
          onClick={() => {
            navigate("/home");
          }}
          bg={theme.primaryDark}
          aria-label="Search database"
          borderRadius={"30px"}
          icon={<ArrowBackIcon />}
        />
        <Avatar marginLeft={"20px"} height={"180px"} width={"180px"} />
        <VStack
          marginLeft={"20px"}
          alignItems="start"
          borderColor={"black"}
          borderWidth={1}
          p={"30px"}
        >
          <Text fontSize={"30px"}>
            {/* {username} */}
            hu_kaixiang
          </Text>
          <Text fontSize={"20px"}>A 15-year-old from Taiwan 🇹🇼</Text>
          <Button
            borderRadius={"12px"}
            backgroundColor={theme.primaryDark}
            color={theme.lightText}
            mt={"20px"}
            p={"12px"}
            fontSize={"14px"}
            _hover={{ bg: theme.primaryLight, cursor: "pointer" }}
            _active={{ bg: "#999", cursor: "pointer" }}
          >
            Add Friend
          </Button>
        </VStack>
      </HStack>
      <Divider />
      <Text>{JSON.stringify(data)}</Text>
    </VStack>
  );
};

export default ProfilePage;
