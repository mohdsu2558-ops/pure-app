export default function SpotDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <g id="spot-unit">
          <ellipse cx="0" cy="0" rx="9" ry="7" fill="none" stroke="#c9a877" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="9" ry="7" fill="#c9a877" opacity="0.15" />
        </g>
        <g id="spot-unit-sage">
          <ellipse cx="0" cy="0" rx="9" ry="7" fill="none" stroke="#8aa583" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="9" ry="7" fill="#8aa583" opacity="0.15" />
        </g>
        <pattern id="spot-pattern" width="120" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <use href="#spot-unit" x="20" y="20" />
          <use href="#spot-unit" x="70" y="50" transform="scale(1.3)" />
          <use href="#spot-unit" x="100" y="10" transform="scale(0.7)" />
          <use href="#spot-unit" x="40" y="80" transform="scale(0.9)" />
          <use href="#spot-unit" x="95" y="85" transform="scale(1.1)" />
        </pattern>
        <pattern id="spot-pattern-sage" width="120" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <use href="#spot-unit-sage" x="20" y="20" />
          <use href="#spot-unit-sage" x="70" y="50" transform="scale(1.3)" />
          <use href="#spot-unit-sage" x="100" y="10" transform="scale(0.7)" />
          <use href="#spot-unit-sage" x="40" y="80" transform="scale(0.9)" />
        </pattern>
      </defs>
    </svg>
  );
}
