import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Riya Tarwani </span>
            from <span className="purple"> Madhya Pradesh, India.</span>
            <br />
            I have completed my Master's in Computer Applications from
            Acropolis Institute of Technology & Research, Indore,
            where I built a strong foundation in software development and backend engineering.
            <br />
            I hold a Bachelor's degree in Computer Applications from
            Shri Vaishnav Institute of Management and Science, affiliated with DAVV.
            <br />
            <br />
            Apart from programming, I enjoy spending my time on activities
            that bring creativity and balance to my life.
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Reading Books
            </li>
            <li className="about-activity">
              <ImPointRight /> Sketching
            </li>
            <li className="about-activity">
              <ImPointRight /> Dancing
            </li>
          </ul>


          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Riya</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
