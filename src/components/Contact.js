import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>Let's connect and collaborate!</p>
      <ul>
        <a href="https://mail.google.com/mail/u/0/#inbox" target="_blank" rel="noreferrer" style={{color:"white"}}><li>📧 Email</li></a>
        <a href="http://www.linkedin.com/in/harikrishnareddy-chandragiri-781bb9259" target="_blank" rel="noreferrer" style={{color:"white"}}><li>💼 LinkedIn</li></a>
        <a href="https://github.com/chandragiriharikrishnareddy" target="_blank" rel="noreferrer" style={{color:"white"}}><li>🐙 GitHub</li></a>
      </ul>
    </section>
  );
};

export default Contact;
