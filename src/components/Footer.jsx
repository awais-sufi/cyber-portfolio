import '../styles/Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          &copy; {year} <span>Awais Ali</span>. All rights reserved.
        </p>
        <div className="footer-links">
          <a href="https://github.com/awais-sufi" target="_blank" rel="noopener noreferrer" className="footer-link">
            <i className="fa-brands fa-github" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/awaisali-exe1" target="_blank" rel="noopener noreferrer" className="footer-link">
            <i className="fa-brands fa-linkedin" /> LinkedIn
          </a>
          <a href="https://wa.me/923356620397" target="_blank" rel="noopener noreferrer" className="footer-link">
            <i className="fa-brands fa-whatsapp" /> WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
