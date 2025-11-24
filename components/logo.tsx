interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "white" | "blue";
}

export function Logo({ className = "", size = "md", variant = "default" }: LogoProps) {
  const sizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
    xl: "h-12 w-12",
  };

  const colors = {
    default: {
      primary: "#0066FF",
      secondary: "#FFD700",
      accent: "#00BFFF",
    },
    white: {
      primary: "#FFFFFF",
      secondary: "#FFD700",
      accent: "#FFFFFF",
    },
    blue: {
      primary: "#0066FF",
      secondary: "#00BFFF",
      accent: "#0033AA",
    },
  };

  const colorScheme = colors[variant];

  return (
    <svg
      className={`${sizes[size]} ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sol Estilizado */}
      <circle cx="50" cy="35" r="15" fill={colorScheme.secondary} />
      
      {/* Raios do Sol */}
      <path
        d="M50 10 L50 20 M50 50 L50 60 M30 35 L20 35 M80 35 L70 35 M35 20 L28 13 M72 13 L65 20 M35 50 L28 57 M72 57 L65 50"
        stroke={colorScheme.secondary}
        strokeWidth="3"
        strokeLinecap="round"
      />
      
      {/* Painel Solar (parte superior) */}
      <rect
        x="25"
        y="55"
        width="50"
        height="20"
        rx="2"
        fill={colorScheme.primary}
      />
      
      {/* Linhas do Painel */}
      <line x1="37.5" y1="55" x2="37.5" y2="75" stroke={colorScheme.accent} strokeWidth="1" opacity="0.5" />
      <line x1="50" y1="55" x2="50" y2="75" stroke={colorScheme.accent} strokeWidth="1" opacity="0.5" />
      <line x1="62.5" y1="55" x2="62.5" y2="75" stroke={colorScheme.accent} strokeWidth="1" opacity="0.5" />
      <line x1="25" y1="65" x2="75" y2="65" stroke={colorScheme.accent} strokeWidth="1" opacity="0.5" />
      
      {/* Pulso de Energia (onda) */}
      <path
        d="M30 85 Q35 80, 40 85 T50 85 T60 85 T70 85"
        stroke={colorScheme.primary}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      >
        <animate
          attributeName="stroke-dasharray"
          values="0,100;100,0"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>
      
      {/* Círculo de Energia */}
      <circle cx="50" cy="85" r="3" fill={colorScheme.accent}>
        <animate
          attributeName="r"
          values="3;5;3"
          dur="2s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="1;0.5;1"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

export function LogoText({ className = "", variant = "default" }: { className?: string; variant?: "default" | "white" }) {
  const textColor = variant === "white" ? "text-white" : "text-foreground";
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Logo size="md" variant={variant} />
      <span className={`text-2xl font-bold tracking-tight ${textColor}`}>
        Solar Pulse
      </span>
    </div>
  );
}

export function LogoFull({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const logoSizes = {
    sm: "sm" as const,
    md: "md" as const,
    lg: "lg" as const,
  };

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      <Logo size={logoSizes[size]} />
      <span className={`${textSizes[size]} font-bold tracking-tight`}>
        Solar Pulse
      </span>
      <span className="text-xs text-muted-foreground">Energia Sustentável</span>
    </div>
  );
}
