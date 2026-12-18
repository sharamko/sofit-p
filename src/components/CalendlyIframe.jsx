'use client';

const CalendlyIframe = ({ link }) => {
  if (!link) {
    return null;
  }
  return (
    <iframe
      src={link}
      width="100%"
      height="100%"
      frameBorder="0"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        maxHeight: '100%',
      }}
    ></iframe>
  );
};

export default CalendlyIframe;
