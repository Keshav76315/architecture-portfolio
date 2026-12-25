/**
 * HankoSeal
 * ---------
 * Minimalist traditional Japanese artisan seal (判子 / 印鑑).
 * Rendered in restrained muted cinnabar (#9e422c — already part of
 * the portfolio's palette) with crisp vertical Mincho kanji.
 */
export default function HankoSeal({
  char = '建',
  label = 'Architecture seal',
  size = 28,
  variant = 'solid', // 'solid' | 'outline'
  className = '',
  style,
}) {
  const isOutline = variant === 'outline';

  return (
    <span
      className={`hanko-seal ${isOutline ? 'hanko-seal--outline' : ''} ${className}`}
      role="img"
      aria-label={label}
      title={label}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.58),
        ...style,
      }}
    >
      {char}
    </span>
  );
}
