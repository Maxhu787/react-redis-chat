import React, { /*useContext,*/ createContext, useEffect, useState } from 'react'
// import { useNavigate } from "react-router-dom"
// import CustomNavbar from "../../components/CustomNavbar"
// import { Container, Header, Content, /*Footer, Panel*/ } from 'rsuite';
import './styles.scss';
// import { AccountContext } from '../../components/AccountContext';
import { Grid, GridItem, Tabs } from '@chakra-ui/react'
import Sidebar from '../../components/Sidebar'
import Chat from '../../components/Chat'
import useSocketSetup from './useSocketSetup';
// const HomePage = ({ socket }) => {
export const FriendContext = createContext();
const HomePage = () => {
  useEffect(() => {
    document.title = 'The Communication Station';
  }, []);
  // const navigate = useNavigate();

  // const { user } = useContext(AccountContext);
  // const logout = () => {
    // alert("logout")
  // }

  const [friendList, setFriendList] = useState([
    { username: "Hu Kaixiang", connected: false },
    { username: "Hu Kaixiang", connected: true }
  ]);
  useSocketSetup();

  return (
    <FriendContext.Provider value={{ friendList, setFriendList }}>
      <Grid templateColumns="repeat(10, 1fr)" h="100vh" as={Tabs}>
        <GridItem colSpan="3" borderRight="1px solid gray">
          <Sidebar />
        </GridItem>
        <GridItem colSpan="7">
          <Chat />
        </GridItem>
      </Grid>
    </FriendContext.Provider>
  )
}

export default HomePage;