import React, { useEffect } from 'react'
import './styles.scss';
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import {
  VStack,
  Heading,
  ButtonGroup,
  Button,
} from '@chakra-ui/react'
import TextField from '../../../components/TextField'
import ToggleColorMode from '../../../components/ToggleColorMode'
import { Navigate, useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Sign up • TCSN';
  }, []);

  return (
    <div className='signup-page'>
      <ToggleColorMode/>
      {localStorage.getItem("username") ? <Navigate to="/" replace /> :   
        <div className='form'>
        <Formik initialValues={{ username: "", password: "" }}
          validationSchema={Yup.object({
            username: Yup.string()
              .required('username required')
              .min(2, "username too short")
              .max(32, "username too long"),
            password: Yup.string()
              .required('password required')
              .min(6, "password too short")
              .max(128, "password too long"),
          })}
          onSubmit={(values, actions) => {
            alert(JSON.stringify(values, null, 2));
            actions.resetForm();
          }}
        >
          <VStack as={Form}
            w={{ base: '90%', md: "500px" }}
            m="auto"
            justify="center"
            h="100vh"
            spacing="1rem"
          >
            <Heading>Sign up</Heading>
            <TextField 
              name="username"
              type="text"
              label="Username"
              placeholder="username"
              minLength={2}
              maxLength={32}
              autoComplete='off'
              autoCapitalize='off' />
            <TextField 
              name="password"
              type="password"
              label="Password"
              placeholder="password"
              minLength={6}
              maxLength={128}
              autoComplete='off'
              autoCapitalize='off'
            />
            <ButtonGroup pt="1rem">
              <Button colorScheme='messenger' type='submit'>
                Sign up
              </Button>
              <Button onClick={() => navigate("/")}>
                Log in
              </Button>
            </ButtonGroup>
          </VStack>
        </Formik>
        </div>
      }
    </div>
  )
}

export default SignupPage;