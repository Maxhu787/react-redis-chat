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
import { getThemeStyles } from "../../components/colorTheme";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { useParams, useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { currentTheme } = useContext(ThemeContext);
  const theme = getThemeStyles(currentTheme);
  const navigate = useNavigate();
  const bg = useColorModeValue(theme.lightBackground, theme.darkBackground);
  const borderColor = useColorModeValue(theme.lightBorder, theme.darkBorder);
  const { userid } = useParams();

  return (
    <Container
      bg={bg}
      marginTop={"24px"}
      borderRadius={"12px"}
      p={"20px"}
      className="profile-page"
    >
      profile {userid}
    </Container>
  );
};

export default ProfilePage;
