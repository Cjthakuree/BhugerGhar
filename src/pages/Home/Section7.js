import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Section7() {
  return (
    <section className="contact_section">
      <Container>
        <Row className="justify-content-center">
          <Col sm={8} className="text-center">
            <h4>We Guarantee</h4>
            <h2>30 Minutes Delivery!</h2>
            <p>
                Hungry? We’ve got you covered! Enjoy hot, fresh, and flavorful meals delivered right to your door in 30 minutes or less — guaranteed for your satisfaction.

            </p>
            <Link to="/" className="btn btn_red px-4 py-2 rounded-0">
              Call: 01-214578
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section7;
