/*
  Mesob table diagram: 3 machines joining a shared table and pooling their RAM.
  Animated with CSS only; honors prefers-reduced-motion (elements are static
  then). Drawn here from scratch — nothing copied from any template.
*/
export function MachinesDiagram() {
  return (
    <svg
      className="w-full h-auto max-w-[560px] mx-auto"
      viewBox="0 0 720 420"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Three computers joining a shared mesob table and pooling RAM"
    >
      <defs>
        <marker
          id="arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="2"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0 0 L8 2 L0 4 Z" fill="currentColor" />
        </marker>
      </defs>

      {/* The shared mesob table */}
      <ellipse cx="360" cy="330" rx="300" ry="80" className="text-muted-foreground/60" strokeDasharray="60 20" />
      <text
        x="360"
        y="302"
        textAnchor="middle"
        className="text-[0.8rem] text-muted-foreground/70 tracking-widest machine"
        style={{ animationDelay: '0.8s' }}
      >
        mesob — shared resources
      </text>

      {/* Connection lines to the table */}
      <line x1="130" y1="250" x2="175" y2="290" className="connector" />
      <line x1="360" y1="120" x2="360" y2="205" className="connector" />
      <line x1="590" y1="240" x2="545" y2="290" className="connector" />

      {/* Machine 1 */}
      <g className="machine" style={{ animationDelay: '0s' }}>
        <rect x="100" y="130" width="60" height="110" rx="5" />
        <rect x="115" y="140" width="30" height="8" rx="2" />
        <rect x="125" y="180" width="10" height="50" />
        <rect x="100" y="250" width="60" height="6" />
        <text x="130" y="272" textAnchor="middle" className="text-[0.75rem] text-muted-foreground">
          PC 1
        </text>
        <rect x="110" y="200" width="40" height="60" rx="2" className="fill-accent/80 ram-bar" style={{ transformOrigin: 'bottom' }} />
      </g>

      {/* Machine 2 */}
      <g className="machine" style={{ animationDelay: '0.25s' }}>
        <rect x="330" y="30" width="60" height="90" rx="5" />
        <rect x="345" y="40" width="30" height="8" rx="2" />
        <rect x="355" y="80" width="10" height="40" />
        <rect x="330" y="130" width="60" height="6" />
        <text x="360" y="152" textAnchor="middle" className="text-[0.75rem] text-muted-foreground">
          PC 2
        </text>
        <rect x="340" y="100" width="40" height="45" rx="2" className="fill-accent/80 ram-bar" style={{ transformOrigin: 'bottom' }} />
      </g>

      {/* Machine 3 */}
      <g className="machine" style={{ animationDelay: '0.5s' }}>
        <rect x="560" y="120" width="60" height="110" rx="5" />
        <rect x="575" y="130" width="30" height="8" rx="2" />
        <rect x="585" y="170" width="10" height="50" />
        <rect x="560" y="240" width="60" height="6" />
        <text x="590" y="262" textAnchor="middle" className="text-[0.75rem] text-muted-foreground">
          PC 3
        </text>
        <rect x="570" y="190" width="40" height="55" rx="2" className="fill-accent/80 ram-bar" style={{ transformOrigin: 'bottom' }} />
      </g>
    </svg>
  )
}
