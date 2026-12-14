'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import Modal from 'react-bootstrap/Modal';
import GoogleVideo from '../../components/proyectos/googleDrive';
import styles from '@/app/assets/styles/Proyectos.module.css';
import layout from '@/app/assets/styles/layout.module.css';

type Project = { title: string; content: string; src: string; technologies: string[] };

const emphasis = {
  tech: (children: ReactNode) => <strong>{children}</strong>,
  api: (children: ReactNode) => <strong>{children}</strong>,
};

function ApproachItem({ title, text, icon }: { title: string; text: ReactNode; icon: string }) {
  const [expanded, setExpanded] = useState(true);
  const id = `approach-${icon}`;
  return (
    <div className={styles.topic}>
      <h3>
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
          <i className={`bi bi-${icon}`} aria-hidden="true" />
          {title}
          <i className="bi bi-chevron-down" aria-hidden="true" />
        </button>
      </h3>
      <p id={id} hidden={!expanded}>{text}</p>
    </div>
  );
}

export default function Proyectos() {
  const t = useTranslations('proyectos');
  const [selected, setSelected] = useState<Project | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const details = useRef<HTMLElement>(null);
  const projects: Project[] = [
    {
      title: t('ttl1'), content: t('txt1'), src: 'https://youtu.be/jvYOgdgVkGs',
      technologies: [t('txt37'), t('txt38'), t('txt39'), t('txt40'), t('txt41'), t('txt42'), t('txt43')],
    },
    {
      title: t('ttl2'), content: t('txt2'), src: 'https://youtu.be/A3ziU7yvIDM',
      technologies: [t('txt44'), t('txt45'), t('txt46'), t('txt47'), t('txt48'), t('txt49')],
    },
    {
      title: t('ttl3'), content: t('txt3'), src: 'https://youtu.be/ydHVm7IAzBU',
      technologies: [t('txt50')],
    },
  ];
  const approach = [
    { title: t('ttl6'), text: t.rich('txt33', emphasis), icon: 'code-slash' },
    { title: t('ttl7'), text: t.rich('txt35', emphasis), icon: 'layers' },
    { title: t('ttl8'), text: t.rich('txt36', emphasis), icon: 'shield-check' },
    { title: t('ttl9'), text: t.rich('txt34', emphasis), icon: 'server' },
  ];

  function closeDetails() {
    setShowDetails(false);
  }

  function cycleFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab' || event.defaultPrevented) return;
    const first = closeButton.current;
    const last = details.current;
    if (!first || !last) return;
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <div className={`container ${styles.portfolio}`}>
        <h1>{t('ttl4')}</h1>
        <p className={styles.intro}>{t('txt4')}</p>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-lg-4" key={project.src}>
              <article className={styles.project}>
                <GoogleVideo src={project.src} title={project.title} showThumbnail eagerThumbnail={index === 0} />
                <div className={styles.summary}>
                  <h2>{project.title}</h2>
                  <p>{project.content}</p>
                  <button
                    type="button"
                    className={layout.secondary}
                    aria-haspopup="dialog"
                    aria-label={t('txt31', { title: project.title })}
                    onClick={(event) => {
                      event.currentTarget.focus();
                      setSelected(project);
                      setShowDetails(true);
                    }}
                  >
                    {t('txt5')}<i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
        <Modal
          show={showDetails}
          centered
          scrollable
          fullscreen="sm-down"
          className={styles.projectModal}
          dialogClassName={styles.projectDialog}
          contentClassName={styles.projectContent}
          backdropClassName={styles.projectBackdrop}
          aria-labelledby="project-title"
          onShow={() => closeButton.current?.focus()}
          onKeyDown={cycleFocus}
          onHide={closeDetails}
          onExited={() => setSelected(null)}
        >
          {selected && (
            <>
              <Modal.Header className={styles.projectHeader}>
                <Modal.Title as="h2" id="project-title">{selected.title}</Modal.Title>
                <button ref={closeButton} type="button" className={layout.iconButton} aria-label={t('txt32')} onClick={closeDetails}>
                  <i className="bi bi-x-lg" aria-hidden="true" />
                </button>
              </Modal.Header>
              <Modal.Body className={styles.projectBody}>
                <GoogleVideo src={selected.src} title={selected.title} active={showDetails} />
                <section ref={details} className={styles.details} tabIndex={0} aria-labelledby="project-description">
                  <h3 id="project-description">{t('ttl10')}</h3>
                  <p>{selected.content}</p>
                  <h3>{t('ttl11')}</h3>
                  <ul className={styles.badges}>
                    {selected.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                </section>
              </Modal.Body>
            </>
          )}
        </Modal>

        <section className={styles.approach}>
          <div className="row g-4">
            <div className="col-lg-5">
              <div className={styles.approachIntro}>
                <h2>{t('ttl5')}</h2>
                <p className={styles.intro}>{t('txt6')}</p>
              </div>
            </div>
            <div className="col-lg-7">
              {approach.map((item) => <ApproachItem key={item.icon} {...item} />)}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
