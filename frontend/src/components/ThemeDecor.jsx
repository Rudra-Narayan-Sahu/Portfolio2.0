// Signature 3D matte geometric cubes & cool sunglasses badge matching img-1 and img-2

export function IsometricCube({
  size = 64,
  variant = 'orange',
  className = '',
  rotate = 0,
}) {
  const palette =
    variant === 'orange'
      ? {
          top: '#F0753D',
          left: '#E2632A',
          right: '#B14315',
        }
      : {
          top: '#2C2724',
          left: '#221E1B',
          right: '#171412',
        };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        transform: `rotate(${rotate}deg)`,
        filter: 'drop-shadow(0 18px 24px rgba(0, 0, 0, 0.45))',
      }}
    >
      {/* Top face */}
      <polygon points="50,8 88,28 50,48 12,28" fill={palette.top} />
      {/* Left face */}
      <polygon points="12,28 50,48 50,92 12,72" fill={palette.left} />
      {/* Right face */}
      <polygon points="50,48 88,28 88,72 50,92" fill={palette.right} />
    </svg>
  );
}

export function CoolSunglassesBadge({ size = 54, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ filter: 'drop-shadow(0 16px 22px rgba(0, 0, 0, 0.5))' }}
    >
      <defs>
        <radialGradient id="coolSphere" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ECE9E6" />
          <stop offset="55%" stopColor="#B8B2AC" />
          <stop offset="100%" stopColor="#6D6660" />
        </radialGradient>
      </defs>
      {/* Matte 3D sphere */}
      <circle cx="50" cy="50" r="42" fill="url(#coolSphere)" />
      {/* Sunglasses bridge & frames */}
      <path
        d="M17 40 C17 36 22 35 32 35 C41 35 46 37 47 41 L53 41 C54 37 59 35 68 35 C78 35 83 36 83 40 L83 46 C81 56 75 60 66 60 C57 60 53 55 52 46 L48 46 C47 55 43 60 34 60 C25 60 19 56 17 46 Z"
        fill="#141110"
      />
      {/* Subtle lens shine */}
      <path d="M23 41 L32 41 L27 52 L22 52 Z" fill="#FFFFFF" fillOpacity="0.14" />
      <path d="M58 41 L67 41 L62 52 L57 52 Z" fill="#FFFFFF" fillOpacity="0.14" />
      {/* Confident smirk */}
      <path
        d="M39 69 C45 73 56 72 62 66"
        stroke="#1C1917"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
