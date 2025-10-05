const Footer = () => {
  const socialLinks = [
    { icon: "fab fa-facebook", href: "#", label: "Facebook" },
    { icon: "fab fa-instagram", href: "#", label: "Instagram" },
    { icon: "fab fa-youtube", href: "#", label: "YouTube" },
    { icon: "fab fa-tiktok", href: "#", label: "TikTok" },
    { icon: "fab fa-twitter", href: "#", label: "Twitter" },
  ]

  const quickLinks = [
    { href: "#/", label: "Home" },
    { href: "#/videos", label: "Videos" },
    { href: "#/events", label: "Events" },
    { href: "#/gallery", label: "Gallery" },
    { href: "#/contact", label: "Contact" },
  ]

  return (
    <footer className="bg-black border-t border-gray-800 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                <i className="fas fa-tv text-black text-lg"></i>
              </div>
              <h3 className="text-xl font-bold rasta-gradient">BRUK OUT TV</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your premier destination for reggae and dancehall music culture. Bringing you the latest videos, events,
              and artist content.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Connect With Us</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>
                <i className="fas fa-envelope mr-2"></i>
                info@brukouttv.com
              </p>
              <p>
                <i className="fas fa-phone mr-2"></i>
                +1 (555) 123-4567
              </p>
            </div>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-yellow-500 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Bruk Out TV. All rights reserved. | www.brukouttv.com
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
