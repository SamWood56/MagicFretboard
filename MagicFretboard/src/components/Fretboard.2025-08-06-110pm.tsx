import { useState } from "react";
import styles from "./Fretboard.module.css";

const chromaticScale = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const stringTunings = ["E", "A", "D", "G", "B", "E"];
const frets = Array.from({ length: 24 }, (_, i) => i); // 0 to 23

const getNoteIndex = (note: string) => chromaticScale.indexOf(note);
const getNoteAtFret = (openNote: string, fret: number) => {
    const startIndex = getNoteIndex(openNote);
    const noteIndex = (startIndex + fret) % chromaticScale.length;
    return chromaticScale[noteIndex];
};

export default function Fretboard() {
    const numStrings = stringTunings.length;
    const numFrets = frets.length;
    const fretboardWidth = 900; // px (horizontal: nut to bridge)
    const fretboardHeight = 180; // px (vertical: low E to high E)


    // State for root note selection
    const [rootNote, setRootNote] = useState("C");

    // Reverse stringTunings for rendering so top is high E, bottom is low E
    const renderedStrings = [...stringTunings].reverse();

    // Calculate string spacing so all strings are within the visible area, with no extra space after the last string
    const stringSpacing = fretboardHeight / (numStrings - 1);

    return (
        <div>
            <div
                className={styles.fretboard}
                style={{
                    position: "relative",
                    width: fretboardWidth,
                    height: fretboardHeight,
                    background: "#f5f5f5",
                    border: "2px solid #bbb",
                    margin: "32px auto"
                }}
            >
                {/* Frets (vertical lines) */}
                {frets.map((fret, i) => {
                    const left = (i / (numFrets - 1)) * (fretboardWidth - 1);
                    return (
                        <div
                            key={"fret-" + i}
                            style={{
                                position: "absolute",
                                left,
                                top: 0,
                                width: i === 0 ? 4 : 2, // nut is thicker
                                height: "100%",
                                background: i === 0 ? "#222" : "#aaa",
                                zIndex: 3
                            }}
                        />
                    );
                })}

                {/* Strings (horizontal lines) */}
                {renderedStrings.map((note, i) => {
                    const top = i * stringSpacing + stringSpacing / 2 - 1;
                    return (
                        <div
                            key={"string-" + i}
                            style={{
                                position: "absolute",
                                left: 0,
                                top,
                                width: "100%",
                                height: 2,
                                background: "#444",
                                zIndex: 2
                            }}
                        />
                    );
                })}

                {/* String labels (left side) */}
                {renderedStrings.map((note, i) => {
                    const top = i * stringSpacing + stringSpacing / 2 - 11;
                    return (
                        <div
                            key={note + "-label"}
                            style={{
                                position: "absolute",
                                left: -32,
                                top,
                                width: 28,
                                textAlign: "right",
                                fontWeight: "bold",
                                fontSize: 14
                            }}
                        >
                            {note}
                        </div>
                    );
                })}

                {/* Fret numbers (top) */}
                {frets.map((fret, i) => {
                    const left = (i / (numFrets - 1)) * (fretboardWidth - 1) - 10;
                    return (
                        <div
                            key={"fret-num-" + i}
                            style={{
                                position: "absolute",
                                left,
                                top: -22,
                                width: 24,
                                textAlign: "center",
                                fontSize: 12,
                                color: "#666"
                            }}
                        >
                            {i === 0 ? "Nut" : fret}
                        </div>
                    );
                })}

                {/* Root note dots overlay */}
                {renderedStrings.map((openNote, stringIdx) => {
                    return frets.map((fret, fretIdx) => {
                        const note = getNoteAtFret(openNote, fret);
                        if (note !== rootNote) return null;
                        // Dot size: a little less than the space between each string
                        const dotDiameter = stringSpacing * 0.7;
                        // Center dot exactly on the string line (which is at top = i * stringSpacing + stringSpacing / 2 - 1)
                        const stringLineTop = stringIdx * stringSpacing + stringSpacing / 2 - 1;
                        const top = stringLineTop - dotDiameter / 2;
                        // Place dot to the left of the fret line (except for nut)
                        let left;
                        if (fretIdx === 0) {
                            left = 2 - dotDiameter / 2; // just right of nut, minus half dot width
                        } else {
                            // Find the previous fret's position and place dot halfway between previous and current fret
                            const prevFretLeft = ((fretIdx - 1) / (numFrets - 1)) * (fretboardWidth - 1);
                            const currFretLeft = (fretIdx / (numFrets - 1)) * (fretboardWidth - 1);
                            left = prevFretLeft + (currFretLeft - prevFretLeft) * 0.5 - dotDiameter / 2;
                        }
                        return (
                            <div
                                key={`dot-${stringIdx}-${fretIdx}`}
                                style={{
                                    position: "absolute",
                                    top,
                                    left,
                                    width: dotDiameter,
                                    height: dotDiameter,
                                    borderRadius: "50%",
                                    background: "#e53935",
                                    border: "2px solid #fff",
                                    boxShadow: "0 1px 4px #0003",
                                    zIndex: 10,
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#fff",
                                    fontWeight: "bold",
                                    fontSize: dotDiameter * 0.6,
                                    userSelect: "none"
                                }}
                                title={`${rootNote} (${openNote} string, fret ${fretIdx === 0 ? 'Nut' : fretIdx})`}
                            >
                                {rootNote}
                            </div>
                        );
                    });
                })}
            </div>
            {/* Root note selector below the fretboard */}
            <div style={{ margin: "16px 0", textAlign: "center" }}>
                <label htmlFor="root-note-select" style={{ fontWeight: "bold", marginRight: 8 }}>Root Note: </label>
                <select
                    id="root-note-select"
                    value={rootNote}
                    onChange={e => setRootNote(e.target.value)}
                    style={{ fontSize: 16, padding: "2px 8px" }}
                >
                    {chromaticScale.map(note => (
                        <option key={note} value={note}>{note}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}