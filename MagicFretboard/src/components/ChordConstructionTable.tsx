import styles from "./Fretboard.module.css";

/**
 * ChordConstructionTable displays a table of common chord types, abbreviations, and chord tones.
 */
export default function ChordConstructionTable() {
  const chords = [
    { name: "Major", abbr: "Maj, M, Δ", tones: "1, 3, 5" },
    { name: "Minor", abbr: "min, m, -", tones: "1, b3, 5" },
    { name: "Diminished", abbr: "dim, o", tones: "1, b3, b5" },
    { name: "Augmented", abbr: "+, aug", tones: "1, 3, #5" },
    { name: "Major 7th", abbr: "Maj7, Δ7", tones: "1, 3, 5, 7" },
    { name: "Minor 7th", abbr: "min7, m7, -7", tones: "1, b3, 5, b7" },
    { name: "Dominant 7th", abbr: "7", tones: "1, 3, 5, b7" },
    { name: "Minor 7b5", abbr: "m7b5, ø7, half-dim", tones: "1, b3, b5, b7" },
    { name: "Diminished 7th", abbr: "dim7, o7", tones: "1, b3, b5, bb7" },
    { name: "Augmented 7th", abbr: "+7, aug7", tones: "1, 3, #5, b7" },
    { name: "Major 6th", abbr: "6, Maj6", tones: "1, 3, 5, 6" },
    { name: "Minor 6th", abbr: "m6, min6, -6", tones: "1, b3, 5, 6" },
    { name: "9th", abbr: "9", tones: "1, 3, 5, b7, 9" },
    { name: "Minor 9th", abbr: "m9, min9, -9", tones: "1, b3, 5, b7, 9" },
    { name: "Major 9th", abbr: "Maj9, Δ9", tones: "1, 3, 5, 7, 9" },
    { name: "11th", abbr: "11", tones: "1, 3, 5, b7, 9, 11" },
    { name: "13th", abbr: "13", tones: "1, 3, 5, b7, 9, 11, 13" },
  ];
  return (
    <div className={styles.majorScaleChartContainer}>
      <h2 className={styles.majorScaleChartTitle}>Chord Construction</h2>
      <table className={styles.majorScaleChartTable}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", paddingLeft: 16 }}>Chord Name</th>
            <th style={{ textAlign: "left", paddingLeft: 16 }}>Abbreviations</th>
            <th style={{ textAlign: "left", paddingLeft: 16 }}>Chord Tones</th>
          </tr>
        </thead>
        <tbody>
          {chords.map((chord, idx) => (
            <tr key={idx}>
              <td style={{ textAlign: "left", paddingLeft: 16 }}>{chord.name}</td>
              <td style={{ textAlign: "left", paddingLeft: 16 }}>{chord.abbr}</td>
              <td style={{ textAlign: "left", paddingLeft: 16 }}>{chord.tones}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
