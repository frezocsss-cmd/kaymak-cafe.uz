/**
 * Lines can be strings or arrays of tokens:
 *   ['TASTE BEYOND', 'EXPECTATIONS.']
 *   [['TASTE', { text: 'BEYOND', className: 'accent' }], 'EXPECTATIONS.']
 */
export default function WordReveal({ lines, className = '', lineClassName = '' }) {
  return (
    <span className={`word-reveal ${className}`}>
      {lines.map((line, lineIndex) => {
        const tokens = Array.isArray(line) ? line : [line]
        return (
          <span className={`anim-line ${lineClassName}`} key={lineIndex}>
            {tokens.map((token, tokenIndex) => {
              const text = typeof token === 'string' ? token : token.text
              const extra = typeof token === 'string' ? '' : token.className || ''
              return text.split(' ').filter(Boolean).map((word, wordIndex) => (
                <span className="word-mask" key={`${tokenIndex}-${wordIndex}`}>
                  <span className={`anim-word ${extra}`}>{word}</span>
                </span>
              ))
            })}
          </span>
        )
      })}
    </span>
  )
}
