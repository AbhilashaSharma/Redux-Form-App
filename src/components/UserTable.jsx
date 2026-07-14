import { Fragment, useEffect } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../redux/user/user.slice";
function UserTable({
  handleShow,
  userEditId,
  setUserEditId,
  handleDeleteShow,
  handleDeleteClose,
  setUserDeleteId,
  userDeleteId,
}) {
  const dispatch = useDispatch();
  const state = useSelector((state) => state.users.data);
  const isFetchLoading = useSelector((state) => state.users.isFetchLoading);

  const handleEdit = (userId) => {
    handleShow();
    setUserEditId(userId);
  };

  const handleDelete = (userId) => {
    handleDeleteShow();
    console.log(userId);
    setUserDeleteId(userId);
  };
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  if (isFetchLoading) {
    return <div>Loading...</div>;
  }
  return (
    <Fragment>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {state
            ? state.map((user) => {
                return (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <Button onClick={() => handleEdit(user.id)}>Edit</Button>
                      <Button
                        variant="danger"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })
            : null}
        </tbody>
      </Table>
    </Fragment>
  );
}

export default UserTable;
