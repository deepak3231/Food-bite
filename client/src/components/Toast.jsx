import React from 'react';

export default function Toast({ message }) {
  return (
    <div id="toast" className={message ? 'toast show' : 'toast'} role="status" aria-live="polite">
      {message}
    </div>
  );
}


