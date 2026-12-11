
export default function WhatsAppButton() {
  const phone = '525574542853';

  const message =
    'Hola, fui víctima de un fraude y quiero que revisen mi caso.';

  const encodedMessage = encodeURIComponent(message);

  const isMobile = /Android|iPhone|iPad|iPod/i.test(
    navigator.userAgent
  );

  const whatsappLink = isMobile
    ? `https://wa.me/${phone}?text=${encodedMessage}`
    : `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`;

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
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Contactar por WhatsApp"
      style={{
        position: 'fixed',
        right: 22,
        bottom: 22,
        zIndex: 9999,
        width: 72,
        height: 72,
        borderRadius: '50%',
        background: '#25D366',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(0,0,0,.28)',
        textDecoration: 'none',
        transition: 'transform .2s ease, background .2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = '#1ebe5b';
        e.currentTarget.style.transform = 'scale(1.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#25D366';
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      <svg
        viewBox="0 0 32 32"
        width="42"
        height="42"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.5 31.5l8-2.1A15.5 15.5 0 1 0 16 .5Zm0 28a12.5 12.5 0 0 1-6.4-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5A12.5 12.5 0 1 1 16 28.5Zm6.9-9.4c-.4-.2-2.2-1.1-2.5-1.2-.4-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 3s1.2 3.4 1.4 3.6c.2.3 2.4 3.7 5.8 5.1.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.3-.7-.5Z" />
      </svg>
    </a>
  );
}
