import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillInstagram
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              Where <span className="purple"> Passion </span> Meets Code
            </h1>
            <p className="home-about-body">
             My journey into programming began with curiosity, and over time it transformed into a genuine passion. 
              <br />
              <br />I have gained hands-on experience as a
              <i>
                <b className="purple"> Node.js Intern at Codezilla, where I worked on building scalable 
backend services, designing RESTful APIs, and managing databases using MongoDB and PostgreSQL. </b>
              </i>
              <br />
              <br />
              Exploring Artificial Intelligence and Machine Learning has strengthened my interest in creating 
solutions that make an impact. I have also completed certifications in &nbsp;
              <i>
                <b className="purple">DBMS, Machine Learning, and 
Oracle AI Foundations,</b> 
                <b>
                 which helped me build a strong technical foundation.
                </b>
              </i>
              <br />
              <br />
             I enjoy learning new technologies, participating in hackathons, and contributing to collaborative 
projects. Along with technical work, I’ve anchored events, volunteered at workshops, and actively 
engaged in problem-solving activitiesexperiences that shaped my confidence and teamwork abilities.

              <i>
                <b>I believe in continuous learning, practical experience, and building solutions that matter. Every step in my journey contributes to becoming a stronger and more skilled developer.
</b>
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Riyatarwani"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://linkedin.com/in/riyatarwani"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
