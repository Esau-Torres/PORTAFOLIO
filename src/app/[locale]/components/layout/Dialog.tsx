import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import styles from '@/app/assets/styles/layout.module.css';

type Props = {
  title: string;
  closeLabel: string;
  onDismiss: () => void;
  children: ReactNode;
  menu?: boolean;
};

// Montado solo desde una acción del usuario. showModal mantiene inerte el fondo.
export default function Dialog({ title, closeLabel, onDismiss, children, menu }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={menu ? styles.menu : styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className={styles.dialogHeader}>
        <h2 id={titleId}>{title}</h2>
        <button type="button" className={styles.iconButton} aria-label={closeLabel} onClick={onDismiss}>
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>
      <div className={styles.dialogBody}>{children}</div>
    </dialog>
  );
}
