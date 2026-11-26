import { useState } from 'react';

const sampleText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nisi dolores minus omnis et tempore, quaerat minima nobis voluptatibus esse atque eaque saepe recusandae.';

const InteractiveFeatures = () => {
  const [count, setCount] = useState(0);
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [isTextDeleted, setIsTextDeleted] = useState(false);
  const [actionMessage, setActionMessage] = useState('');

  return (
    <section className="interactive-features" aria-label="Interactive features">
      <div className="feature-group">
        <p className="feature-count" aria-live="polite">Count: {count}</p>
        <div className="feature-actions">
          <button type="button" onClick={() => setCount((currentCount) => currentCount + 1)}>
            Increase
          </button>
          <button
            type="button"
            className="feature-button--text"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="feature-group">
        <button
          type="button"
          aria-expanded={isTextVisible}
          onClick={() => setIsTextVisible((visible) => !visible)}
        >
          {isTextVisible ? 'Hide text' : 'Show text'}
        </button>
        {!isTextDeleted && isTextVisible && <p className="sample-text">{sampleText}</p>}
        {isTextDeleted ? (
          <button
            type="button"
            className="feature-button--text"
            onClick={() => {
              setIsTextDeleted(false);
              setIsTextVisible(true);
            }}
          >
            Restore text
          </button>
        ) : (
          <button
            type="button"
            className="feature-button--danger"
            onClick={() => setIsTextDeleted(true)}
          >
            Delete
          </button>
        )}
      </div>

      <div className="feature-group">
        <div className="feature-actions" aria-label="Button style examples">
          {['Outline', 'Secondary', 'Ghost'].map((label) => (
            <button
              key={label}
              type="button"
              className={`feature-button--${label.toLowerCase()}`}
              onClick={() => setActionMessage(`${label} button selected.`)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="feature-feedback" role="status">{actionMessage}</p>
      </div>
    </section>
  );
};

export default InteractiveFeatures;
