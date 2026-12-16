import { useId } from "react";

// Five storeys form a sliding elevation. The order limits live in configurator.ts.
export function Facade({ floor }: { floor: number }) {
  const id = "house" + useId().replace(/[^a-z0-9]/gi, "");
  const ref = (name: string) => "#" + id + name;
  const paint = (name: string) => "url(" + ref(name) + ")";
  const top = Math.max(5, floor);
  const active = floor ? (top - floor) * 50 + 108 : 367;
  return (
    <svg className="facade" viewBox="0 0 452 426" aria-hidden="true">
      <defs>
        <linearGradient id={id + "stone"} x2=".88" y2="1">
          <stop stopColor="#fffbeb" />
          <stop offset="1" stopColor="#d9bd99" />
        </linearGradient>
        <linearGradient id={id + "sky"} x2="0" y2="1">
          <stop stopColor="#d7dfdc" />
          <stop offset="1" stopColor="#faf1df" />
        </linearGradient>
        <linearGradient id={id + "roof"} x2=".15" y2="1">
          <stop stopColor="#4d5659" />
          <stop offset="1" stopColor="#798082" />
        </linearGradient>
        <linearGradient id={id + "glass"} x2=".3" y2="1">
          <stop stopColor="#434d52" />
          <stop offset="1" stopColor="#97a39f" />
        </linearGradient>
        <linearGradient id={id + "gold"} x2="0" y2="1">
          <stop stopColor="#ffd182" />
          <stop offset="1" stopColor="#fff4ba" />
        </linearGradient>
        <pattern
          id={id + "tile"}
          width="12"
          height="18"
          patternUnits="userSpaceOnUse"
          patternTransform="skewX(-12)"
        >
          <path
            d="M0 0H12M0 9H12M6 0V9M0 9V18"
            stroke="#303638"
            strokeWidth=".6"
            opacity=".5"
          />
        </pattern>
        <pattern
          id={id + "ashlar"}
          width="50"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0H50M0 11H50M22 0V11M0 11V22"
            stroke="#ad9578"
            opacity=".55"
            strokeWidth=".65"
          />
        </pattern>
        <pattern
          id={id + "iron"}
          width="9"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0V12M4.5 0Q-3 5 4.5 10Q12 5 4.5 0"
            stroke="#353935"
            strokeWidth="1"
            fill="none"
          />
        </pattern>
        <g id={id + "window"}>
          <path d="M-17 2H16L24 8V44H-10Z" fill="#513c2e" opacity=".18" />
          <path d="M-14 40V7Q0 -1 14 7V40Z" fill="#fff5da" stroke="#bd9c7b" />
          <path
            d="M-11 40V9Q0 3 11 9V40Z"
            fill="var(--pane)"
            stroke="#372f29"
            strokeWidth="1.3"
          />
          <path d="M-10 8H10V12L-10 29Z" fill="white" opacity=".14" />
          <path
            d="M0 6V40M-11 17H11M-11 29H11"
            stroke="#f7e4be"
            strokeWidth="1.5"
          />
          <path
            d="M-17 6Q0 -3 17 6M-16 42H16"
            fill="none"
            stroke="#fff6e1"
            strokeWidth="3"
          />
          <path d="M-3 1H3L2 6H-2Z" fill="#bf9c76" />
        </g>
        <g id={id + "flowers"}>
          <path d="M0 0H22L20 6H2Z" fill="#a76341" />
          <path
            d="M0 3Q-6 -5 3 -4Q4 -12 11 -6Q17 -13 19 -5Q29 -5 23 6L19 0L16 3L11 -1L4 2Z"
            fill="#536445"
          />
          <path
            d="M6 -3L9 -4M13 -4L16 -6M21 -2L22 -1"
            stroke="#bd6453"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <g id={id + "balcony"}>
          <path d="M0 0H90L102 10H11Z" fill="#59402c" opacity=".34" />
          <path
            d="M5 0V-13H85V0"
            fill={paint("iron")}
            stroke="#393d36"
            strokeWidth="1.5"
          />
          <path d="M0 0H90V4H0Z" fill="#fff1d5" stroke="#bc9d79" />
          <path d="M9 4L16 11V4M74 4V11L81 4" fill="#967d65" />
        </g>
        <g id={id + "level"}>
          <rect width="256" height="50" fill={paint("stone")} />
          <rect width="256" height="50" fill={paint("ashlar")} />
          <path d="M0 0H256V6L0 2Z" fill="#785941" opacity=".22" />
          <path
            d="M6 1V48M250 1V48M78 1V48M178 1V48"
            stroke="#fff3d7"
            strokeWidth="6"
          />
          <path
            d="M9 1V48M253 1V48M81 1V48M181 1V48"
            stroke="#ae9073"
            strokeWidth="2"
          />
          {[33, 103, 153, 223].map((x) => (
            <use key={x} href={ref("window")} x={x} />
          ))}
          <path d="M-3 47H259V50H-3Z" fill="#fff8e4" stroke="#bda487" />
          <use href={ref("balcony")} x="83" y="42" />
        </g>
        <g id={id + "tree"}>
          <path
            d="M0 0L-1 -77M0 -32L-12 -54M0 -52L12 -65"
            stroke="#594932"
            strokeWidth="4"
          />
          <path
            d="M-19 -42Q-32 -50 -20 -65Q-23 -78 -13 -87Q-14 -103 0 -107Q15 -105 15 -86Q24 -72 19 -61Q34 -42 10 -35Q-9 -30 -19 -42"
            fill="#76805a"
          />
          <path
            d="M-14 -39Q7 -40 4 -59Q18 -71 9 -82L9 -101Q19 -87 18 -78Q29 -59 20 -55Q25 -33 1 -33Z"
            fill="#505e46"
          />
          <path
            d="M-21 -57Q-25 -65 -15 -78Q-19 -90 0 -107Q-6 -95 -4 -83Q-14 -82 -12 -71Z"
            fill="#a3a174"
          />
        </g>
      </defs>
      <rect width="452" height="426" fill={paint("sky")} />
      <circle cx="321" cy="111" r="96" fill="#fff9e7" opacity=".68" />
      <path
        d="M0 387V215H26V198H50V245H394V177H418V213H452V387"
        fill="#b8b9aa"
        opacity=".35"
      />
      <path d="M0 387H452V426H0" fill="#d2c3aa" />
      <path
        d="M69 392L343 362L452 386V407L145 395Z"
        fill="#746550"
        opacity=".26"
      />
      <g transform="translate(68 0)">
        <path d="M256 83L304 105V369L256 389Z" fill="#aa9479" />
        <path d="M256 83L304 105V369L256 389Z" fill={paint("ashlar")} />
        <g
          transform="matrix(.68 .26 0 1 256 83)"
          style={{ "--pane": paint("glass") } as React.CSSProperties}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0 ${i * 48})`} opacity=".66">
              <use href={ref("window")} x="34" />
            </g>
          ))}
        </g>
        <path d="M33 64V15H47V64M196 46V9H212V46" fill="#bf9b7d" />
        <path d="M30 15H50M193 9H215" stroke="#836d57" strokeWidth="5" />
        <path d="M17 29H238L261 83H-6Z" fill={paint("roof")} />
        <path d="M17 29H238L261 83H-6Z" fill={paint("tile")} />
        <path d="M238 29L286 56L309 106L261 83Z" fill="#474f54" />
        {[33, 103, 153, 223].map((x) => (
          <g key={x} transform={`translate(${x} 48)`}>
            <path d="M-13 26V6Q0 -11 13 6V26Z" fill="#f4dfbb" />
            <path
              d="M-16 7Q0 -13 16 7"
              fill="none"
              stroke="#494834"
              strokeWidth="3"
            />
            <path d="M-9 26V8Q0 -3 9 8V26Z" fill={paint("glass")} />
            <path d="M0 3V26M-9 14H9" stroke="#fff3da" />
          </g>
        ))}
        <path d="M-7 77H263V83H-7Z" fill="#fff3da" stroke="#b49978" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g
            key={i}
            transform={`translate(0 ${83 + i * 50})`}
            style={
              {
                "--pane": paint(floor === top - i ? "gold" : "glass"),
              } as React.CSSProperties
            }
          >
            <use href={ref("level")} />
            {i % 2 === 0 && (
              <>
                <use
                  href={ref("balcony")}
                  transform="translate(10 42) scale(.54 1)"
                />
                <use
                  href={ref("balcony")}
                  transform="translate(198 42) scale(.54 1)"
                />
              </>
            )}
            <use href={ref("flowers")} x={[91, 145, 25, 103, 210][i]} y="34" />
            {i % 2 === 0 && (
              <use href={ref("flowers")} x={i === 2 ? 215 : 126} y="34" />
            )}
            <text
              x="-26"
              y="31"
              fontSize="15"
              textAnchor="middle"
              fill="#645f51"
            >
              {top - i}
            </text>
          </g>
        ))}
        <path d="M0 333H256V389H0Z" fill="#dfc7a6" />
        <path d="M0 333H256V389H0Z" fill={paint("ashlar")} />
        {[36, 77, 179, 220].map((x) => (
          <g key={x} transform={`translate(${x} 340)`}>
            <path
              d="M-14 39V14A14 14 0 0 1 14 14V39Z"
              fill={paint("glass")}
              stroke="#fff4db"
              strokeWidth="3"
            />
            <path d="M0 0V39M-14 15H14" stroke="#efdcbc" strokeWidth="2" />
          </g>
        ))}
        <path
          d="M105 389V357A23 23 0 0 1 151 357V389"
          fill="#41473d"
          stroke="#ffefd5"
          strokeWidth="4"
        />
        <path
          d="M110 354A18 18 0 0 1 146 354Z"
          fill={paint(floor ? "glass" : "gold")}
        />
        <path
          d="M128 354V389M112 360H123V382H112ZM133 360H144V382H133Z"
          stroke="#a1946b"
          fill="none"
        />
        <path d="M99 390H157" stroke="#fff7df" strokeWidth="4" />
        <use
          href={ref("tree")}
          x="-4"
          y="397"
          transform="translate(0 99) scale(1 .75)"
        />
        <use href={ref("tree")} x="294" y="389" />
        <use href={ref("tree")} transform="translate(331 396) scale(.76)" />
        {top > 5 && (
          <path
            d="M0 332H101L108 326L114 338L121 326L127 332H256"
            fill="none"
            stroke="#fff8e6"
            strokeWidth="5"
          />
        )}
        <g
          className="facade-cursor"
          style={{ transform: `translateY(${active}px)` }}
        >
          <rect
            x="-2"
            y="-23"
            width="260"
            height="46"
            rx="2"
            fill="#f29847"
            fillOpacity=".23"
            stroke="#af663c"
            strokeWidth="2"
          />
          <path d="M-22 0H-3" stroke="#8c492b" strokeWidth="2" />
          <circle cx="-26" r="18" fill="#834128" />
          <text x="-26" y="6" fill="white" textAnchor="middle" fontSize="17">
            {floor || "↓"}
          </text>
        </g>
      </g>
    </svg>
  );
}
