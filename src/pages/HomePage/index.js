import React, { /*useContext, */useEffect } from 'react'
// import { useNavigate } from "react-router-dom"
// import CustomNavbar from "../../components/CustomNavbar"
// import { Container, Header, Content, /*Footer, Panel*/ } from 'rsuite';
import './styles.scss';
// import { AccountContext } from '../../components/AccountContext';
import { Grid, GridItem, Tabs } from '@chakra-ui/react'
import Sidebar from '../../components/Sidebar'
import Chat from '../../components/Chat'
// const HomePage = ({ socket }) => {
const HomePage = () => {
  useEffect(() => {
    document.title = 'The Communication Station';
  }, []);
  // const navigate = useNavigate();

  // const { user } = useContext(AccountContext);
  // const logout = () => {
    // alert("logout")
  // }

  return (
    <Grid templateColumns="repeat(10, 1fr)" h="100vh" as={Tabs}>
      <GridItem colSpan="3" borderRight="1px solid gray">
        <Sidebar />
      </GridItem>
      <GridItem colSpan="7">
        <Chat />
      </GridItem>
    </Grid>
  )
}

export default HomePage;