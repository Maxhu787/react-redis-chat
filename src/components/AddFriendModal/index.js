import { Button, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay } from '@chakra-ui/react'
import TextField from '../TextField';
import { Form, Formik } from 'formik';
const Yup = require("yup");

const AddFriendModal = ({isOpen, onClose}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add a friend</ModalHeader>
        <ModalCloseButton />
        <Formik initialValues={{ friendname: "" }}
          validationSchema={Yup.object({
            friendname: Yup.string()
              .required('username required')
              .min(2, "invalid username")
              .max(32, "invalid username")
          })}
          onSubmit={(values, actions) => {
            onClose();
            const vals = { ...values }
          }}
        >
          <Form>
            <ModalBody>
              <TextField
                name="friendname"
                type="text"
                label="Friend's name"
                placeholder="Enter friend's username"
                // minLength={2}
                // maxLength={32}
                autoComplete='off'
                autoCapitalize='off'
                // helper="Ask your friend for their username"
              />
            </ModalBody>
            <ModalFooter>
              <Button colorScheme='blue' type="submit">
                Submit
              </Button>
            </ModalFooter>
          </Form>
        </Formik>
      </ModalContent>
    </Modal>
  )
}

export default AddFriendModal;