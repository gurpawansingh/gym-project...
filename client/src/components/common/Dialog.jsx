import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Dialog({ title, onClose, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="training-dialog" aria-labelledby="dialog-title" onClose={onClose}>
      <div className="dialog-inner">
        <button className="icon-button dialog-close" type="button" aria-label="Close dialog" onClick={() => dialog.current.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        <h2 id="dialog-title" className="display-heading">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
