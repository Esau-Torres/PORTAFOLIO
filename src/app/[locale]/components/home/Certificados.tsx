'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Dialog from '../layout/Dialog';
import styles from '@/app/assets/styles/page.module.css';
import layout from '@/app/assets/styles/layout.module.css';

type Certificate = { title: string; src: string };

function DocumentImage({ title, src, preview = false }: Certificate & { preview?: boolean }) {
  const t = useTranslations('components.certificados');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  return (
    <div className={preview ? styles.preview : styles.thumbnail}>
      {status !== 'error' && (
        <Image
          src={src}
          alt={t('txt1', { title })}
          fill
          sizes={preview ? '(max-width: 1100px) 94vw, 1024px' : '(min-width: 992px) 33vw, 100vw'}
          loading={preview ? 'eager' : 'lazy'}
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
        />
      )}
      {status === 'loading' && <span role="status">{t('txt4')}</span>}
      {status === 'error' && (preview ? (
        <span className={styles.error} role="status">
          <i className="bi bi-exclamation-circle" aria-hidden="true" /> {t('txt5')}
        </span>
      ) : <i className="bi bi-file-earmark-x" aria-hidden="true" />)}
    </div>
  );
}

export default function Certificados() {
  const t = useTranslations('components.certificados');
  const [selected, setSelected] = useState<Certificate | null>(null);
  const certificates = [
    { title: t('ttl1'), src: '/images/certificado1.png' },
    { title: t('ttl2'), src: '/images/certificado02.png' },
    { title: t('ttl3'), src: '/images/certificado3.png' },
  ];

  return (
    <section className={styles.section}>
      <h2>{t('ttl4')}</h2>
      <div className="row g-4">
        {certificates.map((certificate) => (
          <div className="col-lg-4" key={certificate.src}>
            <article className={styles.certificate}>
              <DocumentImage {...certificate} />
              <h3>{certificate.title}</h3>
              <button
                type="button"
                className={layout.secondary}
                aria-haspopup="dialog"
                onClick={(event) => {
                  event.currentTarget.focus();
                  setSelected(certificate);
                }}
              >
                {t('txt2', { title: certificate.title })}<i className="bi bi-arrows-angle-expand" aria-hidden="true" />
              </button>
            </article>
          </div>
        ))}
      </div>
      {selected && (
        <Dialog title={t('txt1', { title: selected.title })} closeLabel={t('txt3')} onDismiss={() => setSelected(null)}>
          <DocumentImage {...selected} preview />
        </Dialog>
      )}
    </section>
  );
}
