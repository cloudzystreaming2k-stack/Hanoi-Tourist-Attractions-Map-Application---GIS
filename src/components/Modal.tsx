import type { ReactNode } from 'react';
import './Modal.css';

interface Props {
   isOpen: boolean;
   onClose: () => void;
   children: ReactNode;
}

export const Modal = ({ isOpen, onClose, children }: Props) => {
   if (!isOpen) return null;

   return (
      <div className="modal-overlay" onClick={onClose}>
         <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {children}
         </div>
      </div>
   );
};
