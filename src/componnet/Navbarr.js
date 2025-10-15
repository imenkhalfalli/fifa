import React from 'react'
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function Navbarr() {
  return (
    <div>
      <Navbar expand="lg" className="bg-primary">
        <Container>
          <Navbar.Brand href="#home" className="text-white fw-bold">
            ⚽ FIFA World
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">

            <Nav className="me-auto">
              <Nav.Link href="#home" className="text-white">Home</Nav.Link>
              <Nav.Link href="#link" className="text-white">Compétitions</Nav.Link>
              <NavDropdown title="Statistiques" id="basic-nav-dropdown" className="text-white">
                <NavDropdown.Item href="#action/3.1">Buteurs</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">Passeurs</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3">Classements</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4">Statistiques</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="#teams" className="text-white">Équipes</Nav.Link>
            </Nav>

            {/* ✅ Moteur de recherche */}
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Rechercher..."
                className="me-2"
                aria-label="Search"
              />
              <Button variant="warning" className="text-dark">Search</Button>
            </Form>

          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default Navbarr;