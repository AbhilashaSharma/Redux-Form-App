import { React, useEffect } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { changeMode } from "../redux/app/app.slice";
function Header({}) {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.appMode.mode);

  useEffect(() => {
    document.querySelector("html").setAttribute("data-bs-theme", mode);
  }, [mode]);
  return (
    <Navbar data-bs-theme={mode}>
      <Container>
        <Navbar.Brand href="#home">Navbar</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#features">Features</Nav.Link>
          <Nav.Link href="#pricing">Pricing</Nav.Link>
        </Nav>

        <div className="form-check form-switch" data-bs-theme={mode}>
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            checked={mode === "dark"}
            onClick={() =>
              dispatch(changeMode(mode === "light" ? "dark" : "light"))
            }
            onChange={() =>
              dispatch(changeMode(mode === "light" ? "dark" : "light"))
            }
            id="switchCheckDefault"
          />
          <label className="form-check-label" htmlFor="switchCheckDefault">
            Mode
          </label>
        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
