
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import './FloatingContact.css';

export default function FloatingContact() {
  const number = '919616945898'; // Replace with your actual phone number

  return (
    <div className="floating-contact">

      <a
        href={`https://wa.me/${number}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="whatsapp-pulse"></span>
        <FaWhatsapp className="whatsapp-logo" />
      </a>

      <a
        href={`tel:+${number}`}
        className="call-float"
        aria-label="Call us"
      >
        <FaPhoneAlt />
      </a>

    </div>
  );
}
