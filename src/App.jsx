import { Fragment, useEffect, useState } from "react";
import UserTable from "./components/userTable";
import Header from "./components/Header";
import UserModel from "./components/UserModel";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers, resetUser } from "./redux/user/user.slice";
import UserDeleteModal from "./components/UserDeleteModal";
function App() {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [userEditId, setUserEditId] = useState(null);
  const [userDeleteId, setUserDeleteId] = useState(null);
  const [mode, setMode] = useState("light");

  const handleClose = () => {
    setShow(false);
    dispatch(resetUser());
  };
  const handleShow = () => setShow(true);
  const handleDeleteClose = () => {
    setShowDelete(false);
    dispatch(resetUser());
  };
  const handleDeleteShow = () => setShowDelete(true);
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);
  return (
    <Fragment>
      <Header />
      <UserTable
        handleShow={handleShow}
        userEditId={userEditId}
        setUserEditId={setUserEditId}
        handleDeleteShow={handleDeleteShow}
        handleDeleteClose={handleDeleteClose}
        userDeleteId={userDeleteId}
        setUserDeleteId={setUserDeleteId}
      />
      <UserModel
        handleClose={handleClose}
        handleShow={handleShow}
        show={show}
        userEditId={userEditId}
      />
      <UserDeleteModal
        handleClose={handleDeleteClose}
        handleShow={handleDeleteShow}
        show={showDelete}
        userDeleteId={userDeleteId}
        setUserDeleteId={setUserDeleteId}
      />
    </Fragment>
  );
}

export default App;
