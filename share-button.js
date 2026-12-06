class ShareButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        * { box-sizing: border-box; margin: 0; }
        .buttons-container {
          display: flex;
          gap: 16px;
        }
        button {
          position: relative;
          width: 68px;
          height: 68px;
          border-radius: 50%;
          border: 0;
          background: #232628;
          color: #ede4cc;
          display: grid;
          place-items: center;
          cursor: pointer;
          overflow: hidden;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.25s, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        button:hover { background: #2b2f32; transform: scale(1.08); }
        button:active { transform: scale(1.02); }
        button:focus-visible { outline: 2px solid #ede4cc; outline-offset: 4px; }

        svg {
          grid-area: 1 / 1;
          width: 26px;
          height: 26px;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease, filter 0.28s ease;
        }
        button:not(.copied):hover .s { transform: rotate(360deg); }
        .s { opacity: 1; filter: blur(0); transform: scale(1) rotate(0deg); }
        .copied .s { opacity: 0; filter: blur(4px); transform: scale(0.65) rotate(90deg); pointer-events: none; }
        .c { opacity: 0; filter: blur(4px); transform: scale(0.65) rotate(-45deg); pointer-events: none; }
        .copied .c { opacity: 1; filter: blur(0); transform: scale(1) rotate(0deg); transition-delay: 0.08s; }

        @keyframes arrowShoot {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          40% { transform: translate(-2px, 2px) scale(0.97); opacity: 1; }
          100% { transform: translate(28px, -28px) scale(1.1); opacity: 0; }
        }
        .shooting .arrow { animation: arrowShoot 0.75s cubic-bezier(0.25, 1, 0.5, 1) forwards; }
      </style>

      <div class="buttons-container">
        <button id="b" type="button" aria-label="Share link">
          <svg class="s" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/>
          </svg>
          <svg class="c" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <button id="a" type="button" aria-label="Open link in new tab">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <g class="arrow">
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </g>
          </svg>
        </button>
      </div>
    `;

    const shadow = this.shadowRoot;
    const b = shadow.getElementById('b');
    const a = shadow.getElementById('a');

    let t;
    b.onclick = () => {
      navigator.clipboard?.writeText(location.href);
      b.classList.add("copied");
      b.ariaLabel = "Link copied";
      clearTimeout(t);
      t = setTimeout(() => {
        b.classList.remove("copied");
        b.ariaLabel = "Share link";
      }, 1600);
    };

    a.onclick = () => {
      if (a.classList.contains("shooting")) return;
      a.classList.add("shooting");
      setTimeout(() => {
        setTimeout(() => a.classList.remove("shooting"), 300);
      }, 620);
    };
  }
}

customElements.define('share-buttons', ShareButton);