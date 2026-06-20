import Image from "react-bootstrap/Image";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Badge from "react-bootstrap/Badge";

function About() {
  const skills = [
    "HTML", "CSS","Bootstrap","JavaScript","React","Node.js","Express","MongoDB",
  ];

  return (
    <Container id="about"class="container py-5 mt-5">
      <h1 className="display-3 fw-bold text-center m-5">About Me</h1>

      <Row className="align-items-center">
        <Col md={5} className="text-center mb-4">
          <Image
            src="./src/assets/Images/img5.jpeg"
            style={{ width: "50%", height: "50%" }}
            roundedCircle
          />
        </Col>

        <Col md={7}>
          <h2 className="mb-3">Hi, I'm Nataraj</h2>

          <p className="fs-5">
            I am a passionate Web Developer who enjoys creating dynamic and
            responsive websites.
          </p>

          <p className="fs-5">
            I have experience with HTML, CSS, JavaScript, React, Node.js,
            Express, and MongoDB.
          </p>

          <h3 className="fs-5 mt-4">Skills</h3>

          <div className="d-flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <Badge key={index} bg="primary" className="p-2 fs-6">
                {skill}
              </Badge>
            ))}
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default About;