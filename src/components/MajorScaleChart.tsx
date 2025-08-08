// ...existing code...
import styles from "./Fretboard.module.css";

const roots = [
  "Cb", "Gb", "Db", "Ab", "Eb", "Bb", "F", "C", "G", "D", "A", "E", "B", "F#", "C#"
] as const;
const majorScales: Record<typeof roots[number], string[]> = {
  "Cb": ["Cb", "Db", "Eb", "Fb", "Gb", "Ab", "Bb"],
  "Gb": ["Gb", "Ab", "Bb", "Cb", "Db", "Eb", "F"],
  "Db": ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C"],
  "Ab": ["Ab", "Bb", "C", "Db", "Eb", "F", "G"],
  "Eb": ["Eb", "F", "G", "Ab", "Bb", "C", "D"],
  "Bb": ["Bb", "C", "D", "Eb", "F", "G", "A"],
  "F": ["F", "G", "A", "Bb", "C", "D", "E"],
  "C": ["C", "D", "E", "F", "G", "A", "B"],
  "G": ["G", "A", "B", "C", "D", "E", "F#"],
  "D": ["D", "E", "F#", "G", "A", "B", "C#"],
  "A": ["A", "B", "C#", "D", "E", "F#", "G#"],
  "E": ["E", "F#", "G#", "A", "B", "C#", "D#"],
  "B": ["B", "C#", "D#", "E", "F#", "G#", "A#"],
  "F#": ["F#", "G#", "A#", "B", "C#", "D#", "E#"],
  "C#": ["C#", "D#", "E#", "F#", "G#", "A#", "B#"]
};
const scaleDegreeLabels = ["1", "2", "3", "4", "5", "6", "7"];

export default function MajorScaleChart() {
  return (
    <div className={styles.majorScaleChart}>
      <h3 className={styles.majorScaleChartTitle}>Major Scale Chart</h3>
      <table className={styles.majorScaleTable}>
        <thead>
          <tr className={styles.majorScaleTableHeadRow}>
            <th className={styles.majorScaleTableHeadCell}>Root</th>
            {scaleDegreeLabels.map((deg) => (
              <th key={deg} className={styles.majorScaleTableHeadCell}>{deg}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {roots.map((root, i) => {
            const scaleNotes = majorScales[root];
            return (
              <tr key={root} className={i % 2 === 0 ? styles.majorScaleTableRowEven : styles.majorScaleTableRowOdd}>
                <td className={styles.majorScaleTableRootCell}>{root}</td>
                {scaleNotes.map((n, j) => (
                  <td key={n + j} className={styles.majorScaleTableCell}>{n}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
