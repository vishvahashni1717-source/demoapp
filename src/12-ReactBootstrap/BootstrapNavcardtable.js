import React from "react";
import { Navbar, Nav,NavDropdown,Form,Button,Table} from 'react-bootstrap';
export default function Navboi(){
    return(
        <div className="App">
            <header>
                <Navbar expand ="lg" variant="dark" bg="dark">
                    <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                    <Navbar.Collapse id="basic-navbar-nav" >
                        <Nav className="me-auto">
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#link">Link</Nav.Link>
                            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                                <NavDropdown.Item>Action</NavDropdown.Item>
                                <NavDropdown.Item>Another Action</NavDropdown.Item>
                                <NavDropdown.Item>somethin</NavDropdown.Item>
                                <NavDropdown.Divider/>
                                <NavDropdown.Item href="#action/3.4">Seperated Link</NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                        <Form className="d-flex">
    <Form.Control
        type="text"
        placeholder="search"
        className="me-2"
    />
    <Button variant="outline-success">Search</Button>
</Form>

                     </Navbar.Collapse>
                </Navbar>
            </header>


            <div className="container">
                <div className="row mt-5">
                    {[1,2,3].map((n)=>(
                        <div className="col-lg--4 mb-4 grid-margin" key={n}>
                            <div className="card h-100">
                                <h4 classname="card-header">card title</h4>
                                <div className="card-body">
                                    <p className="card-text">
                                        Ash Nazg Durbataluk 
                                        Ash Nazg Gimbatul
                                        Ash Nazg Thrakatuluk
                                        Agg BurzumIshi Krimpatul
                                    </p>
                                </div>
                                <div className="card-footer">
                                    <Button variant="primary">Learn more nigga</Button>
                                </div>
                            </div>
                        </div>

                    ))}
                </div>
                <div className="row-mb-4">
                    <div className="col-sm-12 grind-margin">
                        <div className="card h-150">
                            <h1 className="card-reader">Table</h1>
                            <div className="card-body">
                                <Table Striped bordered hover>
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>First name</th>
                                            <th>Last name</th>
                                            <th>User name</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>1</td>
                                            <td>Mark</td>
                                            <td>Otto</td>
                                            <td>@mdo</td>
                                        </tr>
                                         <tr>
                                            <td>2</td>
                                            <td>Jacob</td>
                                            <td>Thornton</td>
                                            <td>@fat</td>
                                        </tr>
                                         <tr>
                                            <td>3</td>
                                            <td colSpan="2">Larry the bird</td>
                                            <td>@twitter</td>
                                        </tr>
                                    </tbody>
                                </Table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}