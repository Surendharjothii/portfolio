import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill in Name, Email and Message fields.");
      return;
    }

    setIsSubmitted(true);
  };

  return (
    <>
      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="page">
        <div className="page-header">
          <span className="eyebrow">Let's Connect</span>

          <h2>Get In Touch</h2>

          <div className="divider"></div>

          <p>
            I'm currently open to full-time opportunities, freelance projects,
            and collaborations. Feel free to reach out—I’d love to connect.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Contact Info */}

          <div className="contact-info">
            <p>
              Thank you for visiting my portfolio. If you're looking for a
              Full Stack Java Developer or would like to discuss a project,
              don't hesitate to contact me.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon">📧</div>

                <div className="contact-detail-text">
                  <div className="contact-detail-label">Email</div>

                  <div className="contact-detail-value">
                    surendharjothii@gmail.com
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">📍</div>

                <div className="contact-detail-text">
                  <div className="contact-detail-label">Location</div>

                  <div className="contact-detail-value">
                    Tiruvannamalai, Tamil Nadu, India
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">💼</div>

                <div className="contact-detail-text">
                  <div className="contact-detail-label">LinkedIn</div>

                  <div className="contact-detail-value">
                    <a
                      href="https://www.linkedin.com/in/surendhar-j-497a2722a/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      linkedin.com/in/surendhar-j-497a2722a
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">💻</div>

                <div className="contact-detail-text">
                  <div className="contact-detail-label">GitHub</div>

                  <div className="contact-detail-value">
                    <a
                      href="https://github.com/Surendharjothii"
                      target="_blank"
                      rel="noreferrer"
                    >
                      github.com/Surendharjothii
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}

          <div className="contact-form-box">
            <h3>Send a Message</h3>

            <form onSubmit={submitForm}>
              <div className="form-group">
                <label>Your Name</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Subject</label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label>Message</label>

                <textarea
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
                disabled={isSubmitted}
              >
                {isSubmitted ? "Message Sent ✓" : "Send Message →"}
              </button>

              {isSubmitted && (
                <div className="form-success" style={{ display: "block" }}>
                  ✅ Message sent! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

    </>
  );
}

export default Contact;