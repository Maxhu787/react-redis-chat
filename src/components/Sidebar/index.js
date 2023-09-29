import { ChatIcon } from "@chakra-ui/icons";
import { HStack, VStack, Heading, Button, Divider, TabList, Tab, Text, Circle } from "@chakra-ui/react";

const Sidebar = () => {
  return (
    <VStack py="1.4rem">
      <HStack justify="space-evenly" w="100%">
        <Heading size="md">Add Friend</Heading>
        <Button>
          <ChatIcon/>
        </Button>
      </HStack>
      <Divider/>
      <VStack as={TabList}>
        <HStack as={Tab}>
          <Circle bg="red.500" w="20px" h="20px"/>
          <Text>Hu Kaixiang</Text> 
        </HStack>
        <HStack as={Tab}>
          <Circle bg="green.700" w="20px" h="20px" />
          <Text>Hu Kaixiang</Text>
        </HStack>
      </VStack>
    </VStack>
  )
}

export default Sidebar;