export function BotanicalSprig({
  className = '',
  strokeColor = '#b8975a',
  size = 80,
}: {
  className?: string;
  strokeColor?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 80 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main stem */}
      <path d="M40 108 C40 80 40 50 40 8" stroke={strokeColor} strokeWidth="0.8" strokeLinecap="round" />
      {/* Left branch 1 */}
      <path d="M40 80 C30 74 18 72 12 66" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      {/* Right branch 1 */}
      <path d="M40 80 C50 74 62 72 68 66" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      {/* Left leaf 1 */}
      <path d="M12 66 C8 60 10 52 18 54 C16 60 12 66 12 66Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      {/* Right leaf 1 */}
      <path d="M68 66 C72 60 70 52 62 54 C64 60 68 66 68 66Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      {/* Left branch 2 */}
      <path d="M40 60 C32 55 22 52 16 46" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      {/* Right branch 2 */}
      <path d="M40 60 C48 55 58 52 64 46" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      {/* Left leaf 2 */}
      <path d="M16 46 C12 40 14 32 22 34 C20 40 16 46 16 46Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      {/* Right leaf 2 */}
      <path d="M64 46 C68 40 66 32 58 34 C60 40 64 46 64 46Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      {/* Left branch 3 */}
      <path d="M40 38 C33 33 26 30 22 24" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      {/* Right branch 3 */}
      <path d="M40 38 C47 33 54 30 58 24" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      {/* Left leaf 3 small */}
      <path d="M22 24 C18 19 20 14 26 16 C24 20 22 24 22 24Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      {/* Right leaf 3 small */}
      <path d="M58 24 C62 19 60 14 54 16 C56 20 58 24 58 24Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      {/* Top flower bud */}
      <circle cx="40" cy="8" r="3" stroke={strokeColor} strokeWidth="0.7" fill="none" />
      <path d="M37 8 C37 4 43 4 43 8" stroke={strokeColor} strokeWidth="0.6" fill="none" />
    </svg>
  );
}

export function BotanicalCornerLeft({
  className = '',
  strokeColor = '#b8975a',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      width="120"
      height="100"
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 90 C20 70 10 50 30 30 C50 10 70 20 90 10" stroke={strokeColor} strokeWidth="0.8" strokeLinecap="round" fill="none" />
      <path d="M30 30 C20 20 10 18 5 10" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      <path d="M5 10 C2 6 4 2 8 4 C7 7 5 10 5 10Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
      <path d="M60 20 C55 12 50 8 44 6" stroke={strokeColor} strokeWidth="0.7" strokeLinecap="round" />
      <path d="M44 6 C40 3 38 0 42 2 C43 4 44 6 44 6Z" stroke={strokeColor} strokeWidth="0.6" fill="none" />
    </svg>
  );
}
