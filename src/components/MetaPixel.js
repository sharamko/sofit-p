'use client';

import { useEffect } from 'react';

const MetaPixel = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const script = document.createElement('script');
      // prettier-ignore-start
      script.innerHTML = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '647591410968760');
fbq('track', 'PageView');
      `;
      // prettier-ignore-end
      document.head.appendChild(script);

      const noscript = document.createElement('noscript');
      // prettier-ignore-start
      noscript.innerHTML = `
<img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=647591410968760&ev=PageView&noscript=1"/>
      `;
      // prettier-ignore-end
      document.body.appendChild(noscript);

      return () => {
        document.head.removeChild(script);
        document.body.removeChild(noscript);
      };
    }
  }, []);

  return null;
};

export default MetaPixel;
