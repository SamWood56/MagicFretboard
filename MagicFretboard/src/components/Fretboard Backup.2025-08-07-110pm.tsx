import { useState } from "react";
import styles from "./Fretboard.module.css";
import ChordConstructionTable from "./ChordConstructionTable";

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


    // State for root note, chord type, display mode, and shell note toggle
    const [rootNote, setRootNote] = useState("C");
    const [chordType, setChordType] = useState("Major");
    const [displayMode, setDisplayMode] = useState<"note" | "roman">("note");
    const [showShellOnly, setShowShellOnly] = useState(false);
    const [showChordTable, setShowChordTable] = useState(false);
    const [showCircleOfFifths, setShowCircleOfFifths] = useState(false);
    const [showMajorScaleChart, setShowMajorScaleChart] = useState(false);

    // Chord formulas (intervals in semitones from root)
    const chordFormulas: { [key: string]: number[] } = {
        "Major": [0, 4, 7],
        "Minor": [0, 3, 7],
        "Diminished": [0, 3, 6],
        "Augmented": [0, 4, 8],
        "Major 7th": [0, 4, 7, 11],
        "Minor 7th": [0, 3, 7, 10],
        "Dominant 7th": [0, 4, 7, 10],
        "Minor 7b5": [0, 3, 6, 10],
        // Extended chords
        "Major 9th": [0, 4, 7, 11, 14], // 1, 3, 5, 7, 9
        "Minor 9th": [0, 3, 7, 10, 14],
        "Dominant 9th": [0, 4, 7, 10, 14],
        "Major 11th": [0, 4, 7, 11, 14, 17],
        "Minor 11th": [0, 3, 7, 10, 14, 17],
        "Dominant 11th": [0, 4, 7, 10, 14, 17],
        "Major 13th": [0, 4, 7, 11, 14, 17, 21],
        "Minor 13th": [0, 3, 7, 10, 14, 17, 21],
        "Dominant 13th": [0, 4, 7, 10, 14, 17, 21],
        // Altered/other extensions
        "Minor Major 7th": [0, 3, 7, 11],
        "Minor Major 9th": [0, 3, 7, 11, 14],
        "Minor Major 11th": [0, 3, 7, 11, 14, 17],
        "Minor Major 13th": [0, 3, 7, 11, 14, 17, 21],
        "Augmented 7th": [0, 4, 8, 10],
        "Augmented Major 7th": [0, 4, 8, 11],
        "Augmented 9th": [0, 4, 8, 10, 14],
        "Diminished 7th": [0, 3, 6, 9],
        "Half-diminished 7th": [0, 3, 6, 10],
        // Add more as needed
    };

    // Roman numerals for chord positions (I, bIII, V, etc.)
    const romanNumerals: { [key: number]: string } = {
        0: "I",
        1: "bII",
        2: "II",
        3: "bIII",
        4: "III",
        5: "IV",
        6: "bV",
        7: "V",
        8: "bVI",
        9: "VI",
        10: "bVII",
        11: "VII"
    };

    // Derived variables (must be after state and config declarations)
    const stringSpacing = fretboardHeight / (numStrings - 1);
    const renderedStrings = stringTunings;
    const rootIndex = chromaticScale.indexOf(rootNote);
    const chordIntervals = chordFormulas[chordType] || [];
    const chordNotes = chordIntervals.map(interval => chromaticScale[(rootIndex + interval) % chromaticScale.length]);

    return (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', width: '100%', justifyContent: 'center' }}>
            {/* Sidebar controls */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: 18,
                minWidth: 210,
                marginRight: 32,
                marginTop: 32,
                background: '#f8f8ff',
                border: '2px solid #bbb',
                borderRadius: 12,
                padding: '18px 12px',
                boxShadow: '0 2px 8px #0001',
                fontFamily: 'inherit',
                fontSize: 15
            }}>
                <div style={{ width: '100%' }}>
                    <label htmlFor="root-note-select" style={{ fontWeight: "bold", marginRight: 8 }}>Root Note: </label>
                    <select
                        id="root-note-select"
                        value={rootNote}
                        onChange={e => setRootNote(e.target.value)}
                        style={{ fontSize: 16, padding: "2px 8px", marginBottom: 8, width: '100%' }}
                    >
                        {chromaticScale.map(note => (
                            <option key={note} value={note}>{note}</option>
                        ))}
                    </select>
                </div>
                <div style={{ width: '100%' }}>
                    <label htmlFor="chord-type-select" style={{ fontWeight: "bold", marginRight: 8 }}>Chord Type: </label>
                    <select
                        id="chord-type-select"
                        value={chordType}
                        onChange={e => setChordType(e.target.value)}
                        style={{ fontSize: 16, padding: "2px 8px", marginBottom: 8, width: '100%' }}
                    >
                        {Object.keys(chordFormulas).map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>
                <div style={{ width: '100%' }}>
                    <label htmlFor="display-mode-select" style={{ fontWeight: "bold", marginRight: 8 }}>Show: </label>
                    <select
                        id="display-mode-select"
                        value={displayMode}
                        onChange={e => setDisplayMode(e.target.value as "note" | "roman")}
                        style={{ fontSize: 16, padding: "2px 8px", marginBottom: 8, width: '100%' }}
                    >
                        <option value="note">Notes</option>
                        <option value="roman">Roman Numerals</option>
                    </select>
                </div>
                <div style={{ width: '100%', display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                    <input
                        id="shell-toggle"
                        type="checkbox"
                        checked={showShellOnly}
                        onChange={e => setShowShellOnly(e.target.checked)}
                        style={{ marginRight: 6 }}
                    />
                    <label htmlFor="shell-toggle" style={{ fontWeight: "bold", margin: 0 }}>
                        Show Only Shell Notes
                    </label>
                </div>
                <button
                    style={{ width: '100%', padding: "8px 0", fontSize: 15, borderRadius: 6, border: "1px solid #1976d2", background: showChordTable ? "#e3f2fd" : "#fff", color: "#1976d2", cursor: "pointer", marginBottom: 4 }}
                    onClick={() => setShowChordTable((v) => !v)}
                >
                    {showChordTable ? "Hide" : "Show"} Chord Construction Table
                </button>
                <button
                    style={{ width: '100%', padding: "8px 0", fontSize: 15, borderRadius: 6, border: "1px solid #1976d2", background: showCircleOfFifths ? "#e3f2fd" : "#fff", color: "#1976d2", cursor: "pointer", marginBottom: 4 }}
                    onClick={() => setShowCircleOfFifths((v) => !v)}
                >
                    {showCircleOfFifths ? "Hide" : "Show"} Circle of Fifths
                </button>
                <button
                    style={{ width: '100%', padding: "8px 0", fontSize: 15, borderRadius: 6, border: "1px solid #1976d2", background: showMajorScaleChart ? "#e3f2fd" : "#fff", color: "#1976d2", cursor: "pointer" }}
                    onClick={() => setShowMajorScaleChart((v) => !v)}
                >
                    {showMajorScaleChart ? "Hide" : "Show"} Major Scale Chart
                </button>
            </div>
            {/* Main content: fretboard and reference tables */}
            <div style={{ flex: 1, minWidth: 0 }}>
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

                    {/* Chord notes dots overlay (with shell note filter) */}
                    {renderedStrings.map((openNote, stringIdx) => {
                        return frets.map((fret, fretIdx) => {
                            const note = getNoteAtFret(openNote, fret);
                            const noteIdxInChord = chordNotes.indexOf(note);
                            if (noteIdxInChord === -1) return null;
                            // Shell notes: root, 3rd, 7th (intervals 0, 3/4, 10/11 depending on chord)
                            let isShell = false;
                            if (!showShellOnly) {
                                isShell = true;
                            } else {
                                // Find the interval from root in semitones
                                const interval = (chromaticScale.indexOf(note) - rootIndex + 12) % 12;
                                // Find which chord interval this note is (e.g., 0, 4, 7, etc.)
                                // Root
                                if (interval === 0) isShell = true;
                                // 3rd (major or minor)
                                if (chordIntervals.includes(3) && interval === 3) isShell = true;
                                if (chordIntervals.includes(4) && interval === 4) isShell = true;
                                // 7th (minor or major)
                                if (chordIntervals.includes(10) && interval === 10) isShell = true;
                                if (chordIntervals.includes(11) && interval === 11) isShell = true;
                            }
                            if (!isShell) return null;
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
                            // Color root note differently
                            const isRoot = note === rootNote;
                            const bgColor = isRoot ? "#e53935" : "#1976d2";
                            // Determine label: note or Roman numeral
                            let label = note;
                            if (displayMode === "roman") {
                                // Find the interval from root in semitones
                                const interval = (chromaticScale.indexOf(note) - rootIndex + 12) % 12;
                                // Find which chord interval this note is (e.g., 0, 4, 7, etc.)
                                const chordIntervalIdx = chordIntervals.findIndex(i => (i % 12) === interval);
                                label = chordIntervalIdx !== -1 ? romanNumerals[chordIntervals[chordIntervalIdx] % 12] : "?";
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
                                        background: bgColor,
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
                                    title={`${note} (${openNote} string, fret ${fretIdx === 0 ? 'Nut' : fretIdx})`}
                                >
                                    {label}
                                </div>
                            );
                        });
                    })}
                </div>
                {/* Reference tables below the fretboard */}
                {showChordTable && (
                    <div style={{ margin: "24px auto 0 auto", maxWidth: 600 }}>
                        <ChordConstructionTable />
                    </div>
                )}
                {showCircleOfFifths && (
                    <div style={{ margin: "24px auto 0 auto", textAlign: "center" }}>
                        <div>
                            <h2 style={{ marginBottom: 8 }}>Circle of Fifths</h2>
                            <CircleOfFifths />
                        </div>
                    </div>
                )}
                {showMajorScaleChart && (
                    <div style={{ margin: "24px auto 0 auto", maxWidth: 700 }}>
                        <MajorScaleChart />
                    </div>
                )}
            </div>
        </div>
    );
}

// Major scale chart component
function MajorScaleChart() {
    // Only show these roots, in this order:
    const roots = ["Cb", "Gb", "Db", "Ab", "Eb", "Bb", "F", "C", "G", "D", "A", "E", "B", "F#", "C#"] as const;
    // For each root, provide the correct major scale notes (with correct enharmonic spellings)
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
    return (
        <div style={{
            minWidth: 320,
            background: '#f8f8ff',
            border: '2px solid #bbb',
            borderRadius: 12,
            padding: '18px 12px',
            margin: '32px 16px 0 0',
            boxShadow: '0 2px 8px #0001',
            fontFamily: 'inherit',
            fontSize: 15
        }}>
            <h3 style={{ textAlign: 'center', margin: '0 0 12px 0', fontSize: 18 }}>Major Scale Chart</h3>
            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                background: '#fff',
                boxShadow: '0 1px 4px #0001',
                borderRadius: 8,
                overflow: 'hidden',
            }}>
                <thead>
                    <tr style={{ background: '#e3e8f0' }}>
                        <th style={{ border: '1px solid #bbb', fontWeight: 'bold', fontSize: 15, padding: '6px 0', textAlign: 'center' }}>Root</th>
                        {scaleDegreeLabels.map((deg) => (
                            <th key={deg} style={{ border: '1px solid #bbb', fontWeight: 'bold', fontSize: 15, padding: '6px 0', textAlign: 'center' }}>{deg}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {roots.map((root, i) => {
                        const scaleNotes = majorScales[root];
                        return (
                            <tr key={root} style={{ background: i % 2 === 0 ? '#f7fafd' : '#fff' }}>
                                <td style={{ border: '1px solid #bbb', fontWeight: 'bold', color: '#1976d2', padding: '4px 8px', textAlign: 'center', background: '#f0f6ff' }}>{root}</td>
                                {scaleNotes.map((n) => (
                                    <td key={n} style={{ border: '1px solid #bbb', padding: '4px 8px', color: '#333', textAlign: 'center', letterSpacing: 2 }}>{n}</td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

// Simple Circle of Fifths SVG component
export function CircleOfFifths() {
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