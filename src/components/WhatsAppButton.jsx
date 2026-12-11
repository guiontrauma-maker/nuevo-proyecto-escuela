
export default function WhatsAppButton() {
  const handleClick = () => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18535609019/mKp2CJeU8sgdELvlu4ZF',
        transport_type: 'beacon',
      });
    }
  };

  return (
    <a
      href="https://wa.me/525574542853?text=Hola%2C%20fui%20v%C3%ADctima%20de%20un%20fraude%20y%20quiero%20que%20revisen%20mi%20caso."
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Hablar por WhatsApp"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#25D366',
        color: '#fff',
        font: '600 15px system-ui, Arial, sans-serif',
        padding: '12px 22px',
        borderRadius: '8px',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        transition: 'background .2s ease, transform .2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = '#1ebe5b';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#25D366';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      Hablar por WhatsApp
    </a>
  );
}
