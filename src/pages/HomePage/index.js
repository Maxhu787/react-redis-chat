import React, { /*useContext,*/ useEffect, createContext, useState } from 'react'
// import { useNavigate } from "react-router-dom"
// import CustomNavbar from "../../components/CustomNavbar"
// import { Container, Header, Content, /*Footer, Panel*/ } from 'rsuite';
import './styles.scss';
// import { AccountContext } from '../../components/AccountContext';
import { Grid, GridItem, Tabs, useColorModeValue } from '@chakra-ui/react'
import Sidebar from '../../components/Sidebar'
import Chat from '../../components/Chat'
import useSocketSetup from './useSocketSetup';

export const FriendContext = createContext();
export const MessagesContext = createContext();

const HomePage = () => {
  const [friendList, setFriendList] = useState([]);
  const [messages, setMessages] = useState([]);
  const [friendIndex, setFriendIndex] = useState(0);
  // const bg = useColorModeValue('#fff', '#000')
  const bg_secondary = useColorModeValue('#eee', 'rgb(29, 29, 29)')
  useSocketSetup(setFriendList, setMessages);
  useEffect(() => {
    document.title = 'TCSN';
  }, []);
  // const { user } = useContext(AccountContext);

  return (
    <FriendContext.Provider value={{ friendList, setFriendList }}>
      <Grid templateColumns="repeat(10, 1fr)" h="100vh" as={Tabs} onChange={index => setFriendIndex(index)}>
        <GridItem bg={bg_secondary} colSpan="3" borderRight="1px solid gray">
          <Sidebar />
        </GridItem>
        <GridItem colSpan="7" maxHeight="100vh">
          <MessagesContext.Provider value={{ messages, setMessages }}>
            <Chat userid={friendList[friendIndex]?.userid}/>
          </MessagesContext.Provider>
        </GridItem>
      </Grid>
    </FriendContext.Provider>
  )
}

export default HomePage;