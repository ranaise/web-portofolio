// Hand-lettered outlines keep the title crisp at thumbnail size.
export function Wordmark() {
  return (
    <svg viewBox="0 0 416 228" role="img" aria-label="Orca Drift" focusable="false">
      <defs>
        <linearGradient id="foam" x2="0" y2="1">
          <stop stopColor="#fffdf0" offset=".55" /><stop stopColor="#a2e6ff" offset="1" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#fff198" /><stop stopColor="#ffda41" offset=".46" /><stop stopColor="#ff952b" offset="1" />
        </linearGradient>
        <path id="orca" fillRule="evenodd" d="M0 49Q0 0 48 0Q95 0 95 46Q95 94 47 94Q0 94 0 49 M33 47Q33 69 47 69Q62 69 62 45Q62 24 48 24Q33 24 33 47
          M101 92V4Q127 0 148 2Q186 2 186 32Q186 52 167 60L192 92H151L134 62V92Z M134 44Q154 45 154 32Q154 21 134 24Z
          M277 8L266 35C248 22 223 25 223 48Q223 79 268 59L276 86C242 102 188 97 188 50C188 -4 243 -6 277 8Z
          M278 92L301 3L345 0L375 92H339L336 77H309L306 92Z M313 56H332L322 21Z" />
        <path id="drift" fillRule="evenodd" d="M0 4Q94 -12 94 45Q94 96 0 92Z M34 67Q60 67 60 45Q60 23 34 26Z
          M99 92V3Q183 -10 183 32Q183 51 165 59L188 92H149L132 62V92Z M132 44Q151 45 151 32Q151 22 132 24Z
          M190 3L224 2V92H190Z M232 92V3L303 1L301 28H265V39H295V63H265V92Z M307 1H392L388 30H365V92H331V30H306Z" />
        <g id="stack">
          <use href="#orca" x="10" />
          <use href="#drift" y="94" />
        </g>
      </defs>
      <g transform="translate(35 12) skewX(-8)" strokeLinejoin="round">
        <use href="#stack" stroke="#08243b" strokeWidth="17" y="9" />
        <use href="#stack" stroke="#194974" strokeWidth="12" y="5" />
        <use href="#stack" stroke="#08243b" strokeWidth="12" />
        <use href="#orca" fill="url(#foam)" x="10" />
        <use href="#drift" fill="url(#sun)" y="94" />
        <path d="M19 121L20 105L39 104M110 117V105L130 104M242 118V105H265M315 105H346" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}
