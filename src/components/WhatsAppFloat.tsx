import { useState } from 'react';

const WHATSAPP_LOGO_URL =
  'https://logodownload.org/wp-content/uploads/2015/04/whatsapp-logo-icone.png';

export function WhatsAppFloat() {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href="https://api.whatsapp.com/send?phone=5567993174612"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Botão para contato no WhatsApp"
      className="whatsapp-float fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-40 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#00c800] hover:bg-[#009600] transition-colors duration-300 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00c800]"
    >
      {!imgError ? (
        <img
          src={WHATSAPP_LOGO_URL}
          alt="WhatsApp"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full rounded-full object-cover pointer-events-none"
        />
      ) : (
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="h-8 w-8 fill-white pointer-events-none"
        >
          <path d="M.33,48.33,3.06,35.62A23.67,23.67,0,0,1,0,24,24.06,24.06,0,0,1,24.12,0h0a23.95,23.95,0,1,1,0,47.89,24.33,24.33,0,0,1-11-2.61ZM13.7,41.08l.67.36a20.3,20.3,0,0,0,9.74,2.49A20,20,0,1,0,4,24a19.78,19.78,0,0,0,2.89,10.3l.41.68L5.52,43Z" />
          <path d="M34.67,31.75C34.22,33,32,34.21,31,34.31S30,35.12,24.5,33s-9-7.77-9.27-8.13S13,21.92,13,19.27a6.08,6.08,0,0,1,1.89-4.5,2,2,0,0,1,1.45-.67c.36,0,.72.05,1,.05s.77-.18,1.22.9,1.54,3.72,1.67,4a1,1,0,0,1,.05.95,3.53,3.53,0,0,1-.54.89c-.28.32-.58.71-.82.95s-.55.56-.24,1.09a16.48,16.48,0,0,0,3,3.73,14.93,14.93,0,0,0,4.37,2.68c.54.26.86.22,1.17-.14s1.36-1.58,1.72-2.12.72-.45,1.22-.26,3.17,1.47,3.71,1.74.9.41,1,.63A4.4,4.4,0,0,1,34.67,31.75Z" />
        </svg>
      )}
    </a>
  );
}
