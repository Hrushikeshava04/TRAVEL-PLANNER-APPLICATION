import React from 'react';
import ReactDOM from 'react-dom';

function ModalPortal({ children }) {
  const modalRoot = document.getElementById('modal-root');
  return modalRoot ? ReactDOM.createPortal(children, modalRoot) : null;
}

export default ModalPortal;
