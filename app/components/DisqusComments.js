'use client';

import { useEffect, useRef, useState } from 'react';
import { disqusPage, disqusShortname } from '../data/site';

const SCRIPT_ID = 'disqus-embed';

// The Disqus comments widget. The homepage and /community show the same
// conversation because both use the page details from data/site.js.
//
// lazy: wait until the visitor scrolls near the comments before loading them.
export default function DisqusComments({ lazy = false }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(!lazy);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (visible) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setVisible(true);
      },
      { rootMargin: '400px' }
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible) return undefined;
    let active = true;

    // Disqus calls this with its own settings object as "this".
    function config() {
      this.page.url = disqusPage.url;
      this.page.identifier = disqusPage.identifier;
      this.page.title = disqusPage.title;
      this.callbacks.onReady = [() => active && setStatus('ready')];
    }
    window.disqus_config = config;

    const showHelp = () =>
      active && setStatus((now) => (now === 'ready' ? now : 'help'));
    const timer = setTimeout(showHelp, 12000);

    let script = document.getElementById(SCRIPT_ID);
    if (window.DISQUS) {
      // Already loaded on another page of the site, so start it again here.
      window.DISQUS.reset({ reload: true, config });
    } else if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.src = `https://${disqusShortname}.disqus.com/embed.js`;
      script.async = true;
      script.setAttribute('data-timestamp', String(Date.now()));
      // Lets the next page try again if the script was blocked.
      script.addEventListener('error', () =>
        document.getElementById(SCRIPT_ID)?.remove()
      );
      document.body.appendChild(script);
    }
    script?.addEventListener('error', showHelp);

    return () => {
      active = false;
      clearTimeout(timer);
      script?.removeEventListener('error', showHelp);
    };
  }, [visible]);

  return (
    <div
      id="comments"
      ref={box}
      className="min-h-[24rem] rounded border border-edge bg-tomb px-4 py-6 sm:px-8 sm:py-8"
    >
      <div role="status">
        {status === 'loading' && <p>Loading comments…</p>}
        {status === 'help' && (
          <p>
            Comments not showing? An ad blocker or privacy setting may be
            blocking Disqus. Allow it for this site, then reload the page.
          </p>
        )}
      </div>
      <div id="disqus_thread" className="text-linen" />
      <noscript>
        Please enable JavaScript to view the{' '}
        <a href="https://disqus.com/?ref_noscript" className="text-link">
          comments powered by Disqus.
        </a>
      </noscript>
    </div>
  );
}
