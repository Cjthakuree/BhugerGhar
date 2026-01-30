import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import PromotionImage from "../../assets/promotion/pro.png";

function Section4() {
  return (
    <>
      <section className="promotion_section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="text-center mb-5 mb-lg-0">
              <img src={PromotionImage} className="img-fluid" alt="Promotion" />
            </Col>
            <Col lg={6} className="px-5">
                <h2>Nothing brings people together like a good burger</h2>
                <p>
                  There’s something special about sharing a perfectly grilled burger with the people you love. Fresh ingredients, juicy flavors, and the warmth of good company — that’s what makes every bite unforgettable.
                </p>
                <ul>
                  <li>
                    <p>
                      Crafted with fresh, high-quality ingredients for the perfect balance of flavor and texture.
                    </p>
                  </li>
                  <li>
                    <p>
                      Prepared with care and passion to deliver a truly mouthwatering experience.
                    </p>
                  </li>
                  <li>
                    <p>
                      Whether it’s a casual meal or a family gathering, our burgers turn every moment into a celebration.
                    </p>
                  </li>
                </ul>

            </Col>
          </Row>
        </Container>
      </section>

      {/* BG Parallax Scroll */}
      <section className="bg_parallax_scroll"></section>
    </>
  );
}

export default Section4;
