function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 px-6 lg:px-8">

        {/* About Us */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6 hover:text-blue-400 transition duration-300">
            About Us
          </h2>
          <p className="text-base leading-7 hover:text-gray-300 transition duration-300">
            Music School is a premier institution dedicated to teaching the art and science of music.
            We nurture talent from the ground up, fostering a vibrant community of musicians.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6 hover:text-blue-400 transition duration-300">
            Quick Links
          </h2>
          <ul className="space-y-4 text-base">
            <li className="hover:text-blue-400 cursor-pointer transition duration-300 transform hover:translate-x-1">
              Home
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition duration-300 transform hover:translate-x-1">
              About
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition duration-300 transform hover:translate-x-1">
              Courses
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition duration-300 transform hover:translate-x-1">
              Contact
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6 hover:text-blue-400 transition duration-300">
            Follow Us
          </h2>
          <ul className="space-y-4 text-base">
            <li className="hover:text-pink-400 cursor-pointer transition duration-300 transform hover:scale-105">
              Facebook
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition duration-300 transform hover:scale-105">
              Twitter
            </li>
            <li className="hover:text-pink-500 cursor-pointer transition duration-300 transform hover:scale-105">
              Instagram
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-6 hover:text-blue-400 transition duration-300">
            Contact Us
          </h2>
          <p className="text-base leading-7 hover:text-gray-300 transition duration-300">
            New Delhi, India <br />
            Delhi 10001 <br /><br />
            Email: info@musicschool.com <br />
            Phone: (123) 456-7890
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 mt-14 border-t border-gray-800 pt-6 hover:text-white transition duration-300">
        © 2026 Music School. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;