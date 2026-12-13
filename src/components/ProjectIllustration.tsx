import type { ProjectItem } from "../data/portfolio";

interface ProjectIllustrationProps {
  variant: ProjectItem["variant"];
}

export function ProjectIllustration({ variant }: ProjectIllustrationProps) {
  if (variant === "rfm") {
    return (
      <svg
        viewBox="0 0 400 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid-rfm"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="170" fill="url(#grid-rfm)" />

        {/* RFM Input Badges */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="10">
          <rect
            x="24"
            y="48"
            width="68"
            height="24"
            rx="5"
            fill="#0D0D11"
            stroke="rgba(255,255,255,0.14)"
          />
          <text x="58" y="64" textAnchor="middle" fill="#A1A1AA">
            RECENCY
          </text>

          <rect
            x="24"
            y="84"
            width="68"
            height="24"
            rx="5"
            fill="#0D0D11"
            stroke="rgba(255,255,255,0.14)"
          />
          <text x="58" y="100" textAnchor="middle" fill="#A1A1AA">
            FREQUENCY
          </text>

          <rect
            x="24"
            y="120"
            width="68"
            height="24"
            rx="5"
            fill="#0D0D11"
            stroke="rgba(255,255,255,0.14)"
          />
          <text x="58" y="136" textAnchor="middle" fill="#A1A1AA">
            MONETARY
          </text>
        </g>

        {/* Connection lines */}
        <path
          d="M92 60 C 130 60, 128 96, 165 96"
          stroke="rgba(96,165,250,0.4)"
          strokeWidth="1.25"
        />
        <path
          d="M92 96 L 165 96"
          stroke="rgba(96,165,250,0.6)"
          strokeWidth="1.25"
        />
        <path
          d="M92 132 C 130 132, 128 96, 165 96"
          stroke="rgba(96,165,250,0.4)"
          strokeWidth="1.25"
        />

        {/* Cluster plot frame */}
        <rect
          x="165"
          y="24"
          width="210"
          height="122"
          rx="8"
          fill="#0A0A0E"
          stroke="rgba(255,255,255,0.1)"
        />
        {/* Axes */}
        <path
          d="M185 128 L355 128 M185 40 L185 128"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        {/* Cluster 1 (High value) */}
        <circle cx="310" cy="58" r="20" fill="rgba(59,130,246,0.12)" stroke="rgba(96,165,250,0.45)" strokeDasharray="3 3" />
        <circle cx="304" cy="54" r="3" fill="#60A5FA" />
        <circle cx="315" cy="60" r="3" fill="#60A5FA" />
        <circle cx="308" cy="65" r="2.5" fill="#93C5FD" />
        <circle cx="319" cy="51" r="2.5" fill="#60A5FA" />

        {/* Cluster 2 (Mid engagement) */}
        <circle cx="252" cy="84" r="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)" strokeDasharray="3 3" />
        <circle cx="246" cy="82" r="2.5" fill="#D4D4D8" />
        <circle cx="257" cy="88" r="2.5" fill="#D4D4D8" />
        <circle cx="253" cy="77" r="2.5" fill="#A1A1AA" />

        {/* Cluster 3 (Churn risk) */}
        <circle cx="212" cy="106" r="14" fill="rgba(244,63,94,0.08)" stroke="rgba(251,113,133,0.4)" strokeDasharray="3 3" />
        <circle cx="208" cy="104" r="2.5" fill="#FB7185" />
        <circle cx="217" cy="109" r="2.5" fill="#FB7185" />

        <text
          x="348"
          y="40"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          fill="#71717A"
        >
          SEGMENTATION + CHURN
        </text>
      </svg>
    );
  }

  if (variant === "intrusion") {
    return (
      <svg
        viewBox="0 0 400 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid-iot"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="170" fill="url(#grid-iot)" />

        {/* Pipeline Nodes */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          {/* ESP32 */}
          <rect
            x="22"
            y="56"
            width="74"
            height="58"
            rx="8"
            fill="#0D0D11"
            stroke="rgba(255,255,255,0.14)"
          />
          <text x="59" y="82" textAnchor="middle" fill="#E4E4E7">
            ESP32
          </text>
          <text x="59" y="98" textAnchor="middle" fill="#71717A" fontSize="8">
            MOTION + CAM
          </text>

          {/* Spring Boot */}
          <rect
            x="124"
            y="56"
            width="84"
            height="58"
            rx="8"
            fill="#0D0D11"
            stroke="rgba(96,165,250,0.45)"
          />
          <text x="166" y="82" textAnchor="middle" fill="#93C5FD">
            SPRING BOOT
          </text>
          <text x="166" y="98" textAnchor="middle" fill="#71717A" fontSize="8">
            REST API
          </text>

          {/* Roboflow */}
          <rect
            x="236"
            y="30"
            width="76"
            height="48"
            rx="8"
            fill="#0D0D11"
            stroke="rgba(255,255,255,0.16)"
          />
          <text x="274" y="52" textAnchor="middle" fill="#E4E4E7">
            ROBOFLOW
          </text>
          <text x="274" y="66" textAnchor="middle" fill="#60A5FA" fontSize="8">
            AI FILTER
          </text>

          {/* MySQL */}
          <rect
            x="236"
            y="94"
            width="76"
            height="46"
            rx="8"
            fill="#0D0D11"
            stroke="rgba(255,255,255,0.12)"
          />
          <text x="274" y="115" textAnchor="middle" fill="#D4D4D8">
            MYSQL
          </text>
          <text x="274" y="128" textAnchor="middle" fill="#71717A" fontSize="8">
            EVENT LOGS
          </text>

          {/* Telegram */}
          <rect
            x="336"
            y="56"
            width="44"
            height="58"
            rx="8"
            fill="rgba(59,130,246,0.12)"
            stroke="rgba(96,165,250,0.5)"
          />
          <text x="358" y="84" textAnchor="middle" fill="#93C5FD" fontSize="8.5">
            ALERT
          </text>
          <text x="358" y="97" textAnchor="middle" fill="#71717A" fontSize="7.5">
            BOT
          </text>
        </g>

        {/* Flow arrows */}
        <path d="M96 85 L124 85" stroke="#60A5FA" strokeWidth="1.25" />
        <path
          d="M208 75 C222 75, 222 54, 236 54"
          stroke="#60A5FA"
          strokeWidth="1.25"
        />
        <path
          d="M208 95 C222 95, 222 117, 236 117"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.25"
        />
        <path
          d="M312 54 C324 54, 324 85, 336 85"
          stroke="#60A5FA"
          strokeWidth="1.25"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="grid-reg"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="400" height="170" fill="url(#grid-reg)" />

      {/* 5-Fold CV Bars */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="9">
        {[0, 1, 2, 3, 4].map((fold) => {
          const y = 50 + fold * 18;
          const activeX = 26 + fold * 22;
          return (
            <g key={fold}>
              <rect
                x="26"
                y={y}
                width="110"
                height="11"
                rx="3"
                fill="#111116"
                stroke="rgba(255,255,255,0.1)"
              />
              <rect
                x={activeX}
                y={y}
                width="22"
                height="11"
                rx="3"
                fill="rgba(59,130,246,0.45)"
                stroke="#60A5FA"
              />
            </g>
          );
        })}
        <text x="26" y="152" fill="#71717A">
          5-FOLD CROSS-VALIDATION
        </text>
      </g>

      {/* Regression Curve */}
      <rect
        x="164"
        y="24"
        width="212"
        height="122"
        rx="8"
        fill="#0A0A0E"
        stroke="rgba(255,255,255,0.1)"
      />
      <path
        d="M184 128 L356 128 M184 38 L184 128"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1"
      />
      {/* Residual dots */}
      <circle cx="204" cy="116" r="2.5" fill="#71717A" />
      <circle cx="226" cy="99" r="2.5" fill="#A1A1AA" />
      <circle cx="246" cy="92" r="2.5" fill="#60A5FA" />
      <circle cx="268" cy="79" r="2.5" fill="#A1A1AA" />
      <circle cx="290" cy="70" r="2.5" fill="#60A5FA" />
      <circle cx="312" cy="56" r="2.5" fill="#71717A" />
      <circle cx="336" cy="48" r="2.5" fill="#60A5FA" />

      {/* Fit line */}
      <path
        d="M192 121 L348 43"
        stroke="#60A5FA"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      <text
        x="348"
        y="40"
        textAnchor="end"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        fill="#71717A"
      >
        LOG(TARGET) + RF
      </text>
    </svg>
  );
}
