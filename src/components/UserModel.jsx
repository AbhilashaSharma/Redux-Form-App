import { useEffect, useReducer, useState } from "react";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  createUsers,
  fetchUserById,
  changeName,
  changeEmail,
  updateUser,
} from "../redux/user/user.slice";

function UserModel({ handleClose, handleShow, show, userEditId }) {
  const dispatch = useDispatch();

  const { name, email } = useSelector((state) => state.users.user);
  const handleSave = async () => {
    if (userEditId) {
      const data = { id: userEditId, name, email };
      dispatch(updateUser(data));
    } else {
      const data = { name: name, email: email };

      dispatch(createUsers(data));
      toast.success("Users created successfully");
    }

    handleClose();
  };

  useEffect(() => {
    //fetch api by userId
    if (userEditId) {
      dispatch(fetchUserById(userEditId));
    }

    //Binding to state
  }, [userEditId]);
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Create new user modal
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>User Modal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => dispatch(changeName(e.target.value))}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => dispatch(changeEmail(e.target.value))}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default UserModel;
