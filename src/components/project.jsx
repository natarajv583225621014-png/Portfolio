import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Project() {
  return (
    <Container className="py-5 mt-5" id="project" >
        <h1 className="display-3 fw-bold text-center m-5">My Project</h1>
        <Row className="align-items-center">
            <Col xs={12} md={4} className="text-center mb-4">
                {/* <img src="./src/assets/Images/img3.p
                ng" style={{width:"350px", height:"200px"}} rounded />
                <h6 className="fw-bold">Restuarant Event Billing System</h6>
                <p className="fs-5">This project is a web-based application that allows users to manage restaurant events and billing. It provides features such as event creation, menu management, and bill generation.</p> */}
                <Card style={{ width: '25rem',objectFit: 'cover' }}>
                    <Card.Img variant="top" src="./src/assets/Images/img1.png" className="p-4 rounded-5" />
                    <Card.Body>
                        <Card.Title>E-Commerce</Card.Title>
                        <Card.Text>
                            Developed a basic e-commerce site with product, cart, and order modules.
                        </Card.Text>
                        <Button variant="primary">View Details</Button>
                    </Card.Body>
                </Card>
            </Col>
            <Col xs={12} md={4} className="text-center mb-4 ">
                {/* <img src="./src/assets/Images/img4.png" style={{width:"350px", height:"200px"}} rounded />
                <h6 className="fw-bold">College Event Management System</h6>
                <p className="fs-5">This project is a web-based application that allows users to manage college events. It provides features such as event creation, registration management, and event scheduling.</p> */}
                <Card style={{ width: '25rem',objectFit: 'cover' }}>
                    <Card.Img variant="top" src="./src/assets/Images/img2.jpg" className="p-4 rounded-5" />
                    <Card.Body>
                        <Card.Title>student Management System</Card.Title>
                        <Card.Text>
                            A web-based application to manage student details with search functionality based on bloodgroup and location.                        </Card.Text>
                        <Button variant="primary">View Details</Button>
                    </Card.Body>
                </Card>
            </Col>
            <Col xs={12} md={4} className="text-center mb-4 ">
                {/* <img src="./src/assets/Images/img4.png" style={{width:"350px", height:"200px"}} rounded />
                <h6 className="fw-bold">College Event Management System</h6>
                <p className="fs-5">This project is a web-based application that allows users to manage college events. It provides features such as event creation, registration management, and event scheduling.</p> */}
                <Card style={{ width: '25rem',objectFit: 'cover' }} >
                    <Card.Img variant="top" src="./src/assets/Images/img4.jpg" className="p-4 rounded-5" />
                    <Card.Body>
                        <Card.Title>AI voice assistant</Card.Title>
                        <Card.Text>
                            An AI voice assistant is software that can understand spoken language, respond conversationally, and perform tasks using artificial intelligence.                       
                             </Card.Text>
                        <Button variant="primary">View Details</Button>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    </Container>
  );
}

export default Project;