'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import styles from '@/app/assets/styles/Proyectos.module.css';
import layout from '@/app/assets/styles/layout.module.css';

const host = 'https://www.youtube-nocookie.com';

function getYouTubeId(src) {
  try {
    const url = new URL(src);
    if (url.protocol !== 'https:') return null;
    const domain = url.hostname.replace(/^www\./, '');
    let id;
    if (domain === 'youtu.be') id = url.pathname.slice(1);
    if (domain === 'youtube.com' || domain === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') id = url.searchParams.get('v');
      else id = url.pathname.match(/^\/(?:embed|shorts|v)\/([^/]+)$/)?.[1];
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function Thumbnail({ id, title, eager }) {
  const t = useTranslations('components.proyectos');
  const [status, setStatus] = useState('loading');
  return (
    <div className={styles.thumbnail}>
      {status !== 'error' && (
        <Image
          unoptimized
          fill
          loading={eager ? 'eager' : 'lazy'}
          src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
          alt={t('txt7', { title })}
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
        />
      )}
      <div role="status" className={styles.message}>
        {status === 'loading' && t('txt8')}
        {status === 'error' && <span><i className="bi bi-image" aria-hidden="true" /> {t('txt2')}</span>}
      </div>
    </div>
  );
}

// Hay un solo detalle abierto. Reutilizar la API lista, no una petición pendiente
// de un diálogo anterior o de un intento que el usuario decidió cancelar.
function loadAPI(signal) {
  signal.throwIfAborted();
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    const script = document.createElement('script');
    function restore() {
      signal.removeEventListener('abort', cancel);
      if (window.onYouTubeIframeAPIReady === ready) window.onYouTubeIframeAPIReady = previous;
      script.onerror = null;
    }
    function cancel() {
      restore();
      script.remove();
      reject(signal.reason ?? new Error('iframe_api'));
    }
    function ready() {
      restore();
      resolve(window.YT);
      previous?.();
    }
    window.onYouTubeIframeAPIReady = ready;
    signal.addEventListener('abort', cancel, { once: true });
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = cancel;
    document.head.append(script);
  });
}

function PlayerFrame({ id, label, onStatus }) {
  const container = useRef(null);
  const locale = useLocale();
  useEffect(() => {
    const mount = container.current;
    const request = new AbortController();
    const { signal } = request;
    let player;
    let failed = false;
    // Sin respuesta no sabemos si el video existe. Solo ofrecemos recuperación.
    const slow = window.setTimeout(() => {
      if (!signal.aborted && !failed) onStatus('slow');
    }, 12000);

    function report(status, terminal = false) {
      if (signal.aborted || failed) return;
      window.clearTimeout(slow);
      failed = terminal;
      onStatus(status);
    }

    Promise.resolve().then(() => loadAPI(signal)).then((api) => {
      if (signal.aborted) return;
      const frame = document.createElement('iframe');
      const query = new URLSearchParams({ enablejsapi: '1', playsinline: '1', origin: window.location.origin, hl: locale });
      frame.src = `${host}/embed/${id}?${query}`;
      frame.title = label;
      frame.allowFullscreen = true;
      frame.allow = 'encrypted-media; picture-in-picture';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      mount.append(frame);
      player = new api.Player(frame, {
        host,
        events: {
          onReady: () => {
            frame.title = label;
            report('ready');
          },
          onStateChange: ({ data }) => {
            if (data === 1) report('playing');
            else if ([0, 2, 5].includes(data)) report('ready');
          },
          onError: ({ data }) => {
            // 101/150 impiden la inserción, no demuestran indisponibilidad en YouTube.
            if (data === 100) report('unavailable', true);
            else if (data === 153) report('loadError', true);
            else report('playError', true);
          },
        },
      });
    }).catch(() => report('loadError', true));

    return () => {
      request.abort();
      window.clearTimeout(slow);
      player?.destroy();
      mount.replaceChildren();
    };
  }, [id, label, locale, onStatus]);

  return <div ref={container} className={styles.frame} />;
}

function Video({ id, title, active }) {
  const t = useTranslations('components.proyectos');
  const region = useRef(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('loading');
  const loading = status === 'loading' || status === 'slow';
  const failed = !loading && status !== 'ready' && status !== 'playing';
  const label = title ? t('ttl3', { title }) : t('ttl2');

  return (
    <section className={styles.video} ref={region} tabIndex={-1} aria-label={t('ttl2')}>
      {/* Mantener el espacio, no el iframe, durante la salida del modal. */}
      {!failed && (active
        ? <PlayerFrame key={attempt} id={id} label={label} onStatus={setStatus} />
        : <div className={styles.frame} />)}
      <div role="status" aria-atomic="true" className={styles.message}>
        {status === 'loading' && t('txt1')}
        {status === 'slow' && <span className={styles.delay}><i className="bi bi-clock me-2" aria-hidden="true" />{t('txt10')}</span>}
        {failed && <i className="bi bi-exclamation-circle me-2" aria-hidden="true" />}
        {status === 'unavailable' && <><strong>{t('ttl4')}</strong><p>{t('txt6')}</p></>}
        {status === 'playError' && t('txt5')}
        {status === 'loadError' && t('txt9')}
      </div>
      <div className={styles.options}>
        {(failed || status === 'slow') && (
          <button type="button" className={layout.secondary} onClick={() => {
            region.current.focus();
            setStatus('loading');
            setAttempt((value) => value + 1);
          }}>
            {t('txt3')}
          </button>
        )}
        <a href={`https://www.youtube.com/watch?v=${id}`} rel="noopener noreferrer" target="_blank">
          {t('txt4')} <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default function GoogleVideo({ src, title, showThumbnail = false, eagerThumbnail = false, active = true }) {
  const t = useTranslations('components.proyectos');
  const id = getYouTubeId(src);
  if (!id) return <p className={styles.message}>{t('ttl1')}</p>;
  return showThumbnail ? <Thumbnail key={id} id={id} title={title} eager={eagerThumbnail} /> : <Video key={id} id={id} title={title} active={active} />;
}
