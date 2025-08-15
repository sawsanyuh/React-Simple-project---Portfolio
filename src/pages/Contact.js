// src/pages/Contact.jsx
import "../style/main.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="heading">
        Contact <span>Me!</span>
      </h2>

      <form action="https://formsubmit.co/sawsanhani2002@gmail.com" method="POST">
        <div className="input-box">
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
        </div>
        <div className="input-box">
          <input type="number" placeholder="Mobile Number" />
          <input type="text" placeholder="Email subject" />
        </div>
        <textarea
          placeholder="Your Message"
          cols="30"
          rows="10"
        ></textarea>
        <input type="submit" value="Send Message" className="btn" />
      </form>
    </section>
  );
}

export default Contact;
