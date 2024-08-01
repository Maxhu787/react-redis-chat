import React from "react";
import { Center, Icon, Square } from "@chakra-ui/react";
import "./styles.scss";
import CircleFlagsTw from "../../assets/svg/CircleFlagsTw";

const LoadingScreen = () => {
  return (
    <Center h="100vh" className="loading-screen">
      <Square>
        <Icon className="logo" as={CircleFlagsTw} />
      </Square>
    </Center>
  );
};

export default LoadingScreen;
