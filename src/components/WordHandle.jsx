// ## DATI
//word
//wordArray

// # IMPORT DEPENDENCES
import { useState, useContext, useEffect } from "react";

// # IMPORT HOOKS
import useWord from "../hooks/useWord";

// # IMPORT CONTEXT
import { ErrorContext } from "../context/ErrorContext";

// ## FUNZIONE PER ID VALORI TROVATI
function indexesOfChar(wordArray, charInput) {
  const idx = [];
  wordArray.forEach((c, i) => {
    if (c.toUpperCase() === charInput.toUpperCase()) idx.push(i);
  });
  return idx;
}

export default function WordHandle() {
  const [resultString, setResultString] = useState([]);
  const [charInput, setCharInput] = useState("");
  const [win, setWin] = useState(false);
  const { errorCount, setErrorCount } = useContext(ErrorContext);

  // --- Array della parola
  const { word } = useWord();
  const wordArray = word.split("");

  // --- SETTO SPAZI VUOTI IN UI
  useEffect(() => {
    const initial = Array.from({ length: word.length }, (_, i) =>
      word[i] === " " ? " " : ""
    );
    setResultString(initial);
  }, [word]);

  // AGGIORNAMENTO STATO VITTORIA
  useEffect(() => {
    if (!word) {
      setWin(false);
      return;
    }

    // aspetta inizializzazione degli slot
    if (resultString.length !== word.length) return;

    const isWin = resultString.every((ch, i) => word[i] === " " || ch !== "");
    setWin(isWin); // <-- niente prev||
  }, [resultString, word]);

  // --- GESTIONE INPUT
  function handleInput(e) {
    const value = e.target.value;
    setCharInput(value.toUpperCase());
  }

  // --- CONDIZIONE VINCITA
  function winnerCondition() {
    const isWin = resultString.every(
      (ch, i) => wordArray[i] === " " || ch !== ""
    );
    return isWin;
  }

  // --- GESTIONE SUBMIT
  function handleSubmit(e) {
    e.preventDefault();

    if (charInput === "" || !charInput) return;

    if (wordArray.some((c) => c.toUpperCase() === charInput.toUpperCase())) {
      const handleIndex = indexesOfChar(wordArray, charInput); //Prendiamo gli INDICI

      setResultString((prev) => {
        const next = [...prev];
        handleIndex.forEach((i) => {
          next[i] = charInput;
        });
        return next;
      });
      const isWin = winnerCondition();
      if (isWin) setWin(isWin);

      setCharInput(""); // Pulisco input
    } else {
      setErrorCount((prev) => prev + 1);

      setCharInput(""); // Pulisco input
    }
  }

  console.log(errorCount);
  console.log(resultString);
  console.log("VITTORIA: " + win);

  return !win ? (
    <div className="text-center">
      <ul className="list-unstyled d-flex justify-content-center flex-wrap gap-2">
        {resultString.map((c, i) => (
          <li
            key={i}
            className="
    d-flex align-items-center justify-content-center
    border border-2 rounded-2 shadow-sm
    bg-light-subtle text-dark fw-bold fs-4
  "
            style={{
              width: 44,
              height: 56,
              lineHeight: 1,
              position: "relative",
              textTransform: "uppercase",
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            }}
          >
            {c}
          </li>
        ))}
      </ul>

      {/* <h2>{word}</h2> */}

      <div className="text-center">
        <h3>Inserisci una lettera</h3>
        <form
          className="d-flex justify-content-center align-items-center gap-2 mt-3"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            className="
      form-control form-control-lg
      text-center text-uppercase
      rounded-pill shadow-sm
      w-auto
    "
            name="charInput"
            value={charInput}
            maxLength="1"
            pattern="[A-Za-z]"
            onChange={handleInput}
            style={{
              width: 64, // larghezza fissa per una lettera
              letterSpacing: "0.06em",
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            }}
          />
        </form>
      </div>
    </div>
  ) : (
    <div className="container">
      <div className="row">
        <div className="col text-center">
          <h1 className="mb-4">HAI VINTO!</h1>
          <button
            type="button"
            className="
          btn btn-dark btn-lg rounded-pill
          px-4 py-2 fw-semibold shadow
          d-inline-flex align-items-center gap-2
        "
            aria-label="Nuova partita"
          >
            <span className="d-inline-block" aria-hidden="true">
              🔁
            </span>
            Nuova Partita
          </button>
        </div>
      </div>
    </div>
  );
}
