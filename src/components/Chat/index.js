import { TabPanel, TabPanels, VStack } from "@chakra-ui/react";

const Chat = () => {
  return (
    <VStack>
      <TabPanels>
        <TabPanel>friend 1</TabPanel>
        <TabPanel>friend 2</TabPanel>
      </TabPanels>
    </VStack>
  )
}

export default Chat;