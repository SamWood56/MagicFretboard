// ...existing code...

export default function CircleOfFifths() {
  // Major keys in circle of fifths order
  const majors = [
    "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"
  ];
  // Relative minors (a, e, b, f#, c#, g#, d#, bb, f, c, g, d)
  const minors = [
    "a", "e", "b", "f#", "c#", "g#", "d#", "bb", "f", "c", "g", "d"
  ];
  const radius = 130;
  const center = 140;
  // Restore previous text offsets
  const majorTextOffset = 35;
  const minorTextOffset = 60;
  // Precompute positions for majors and minors
  const majorPos = majors.map((_, i) => {
    const angle = (i / majors.length) * 2 * Math.PI - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * (radius - majorTextOffset),
      y: center + Math.sin(angle) * (radius - majorTextOffset),
      angle
    };
  });
  const minorPos = minors.map((_, i) => {
    const angle = (i / minors.length) * 2 * Math.PI - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * (radius - minorTextOffset),
      y: center + Math.sin(angle) * (radius - minorTextOffset),
      angle
    };
  });
  return (
    <svg width={center * 2} height={center * 2} style={{ background: "#fafafa", borderRadius: "50%", boxShadow: "0 2px 8px #0002" }}>
      {/* Outer circle */}
      <circle cx={center} cy={center} r={radius} fill="#fff" stroke="#bbb" strokeWidth={4} />
      {/* Connecting lines from major to minor */}
      {majorPos.map((maj, i) => (
        <line
          key={"line-" + i}
          x1={maj.x}
          y1={maj.y}
          x2={minorPos[i].x}
          y2={minorPos[i].y}
          stroke="#bbb"
          strokeWidth={2}
        />
      ))}
      {/* Major keys */}
      {majors.map((note, i) => (
        <text
          key={note}
          x={majorPos[i].x}
          y={majorPos[i].y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={24}
          fontWeight="bold"
          fill="#333"
          style={{ userSelect: "none" }}
        >
          {note}
        </text>
      ))}
      {/* Minor keys (inside the circle) */}
      {minors.map((note, i) => (
        <text
          key={note}
          x={minorPos[i].x}
          y={minorPos[i].y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={18}
          fontWeight="bold"
          fill="#1976d2"
          style={{ userSelect: "none" }}
        >
          {note}
        </text>
      ))}
      {/* Labels for Major/Minor */}
      <text x={center} y={center - radius + 15} textAnchor="middle" fontSize={16} fill="#333" fontWeight="bold">Major</text>
      <text x={center} y={center + radius - 80} textAnchor="middle" fontSize={16} fill="#1976d2" fontWeight="bold">Minor</text>
    </svg>
  );
}
