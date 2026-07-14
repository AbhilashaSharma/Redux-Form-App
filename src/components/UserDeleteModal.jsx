import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useDispatch } from "react-redux";
import { deleteUserById } from "../redux/user/user.slice";

function UserDeleteModal({ handleShow, handleClose, show, userDeleteId }) {
  const dispatch = useDispatch();
  const handleSave = () => {
    //dispatch action to delete user
    dispatch(deleteUserById(userDeleteId));
    //close model
    handleClose();
  };
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure, You want to delete !</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="danger" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default UserDeleteModal;
