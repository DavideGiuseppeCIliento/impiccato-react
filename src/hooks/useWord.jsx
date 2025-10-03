// # IMPORT DEPENDENCES
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

export default function useWord() {
  const [words, setWords] = useState([]); // tutte le parole caricate
  const [word, setWord] = useState(""); // parola corrente
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- CARICO FILE ED ESTRAGGO UNA PAROLA
  async function wordsRequest() {
    try {
      setLoading(true);
      const res = await axios.get("/italian.txt");
      const text = res.data;
      const parole = text
        .split(/\r?\n/)
        .map((w) => w.trim().toLowerCase())
        .filter((w) => w && /^[a-zàèéìòóù]+$/i.test(w) && w.length > 7);

      setWords(parole);

      // ## PRIMA ESTRAZIONE
      // indice casuale
      const indice = Math.floor(Math.random() * parole.length);
      // parola casuale
      const parolaCasuale = parole[indice];
      setWord(parolaCasuale);
    } catch (e) {
      console.error(e);
      setError("Errore caricamento parole");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Carico parole e estraggo parola casuale
    wordsRequest();
  }, []);

  // --- PESCA NUOVA PAROLA
  const pickWord = useCallback(() => {
    if (!words.length) return;
    const i = Math.floor(Math.random() * words.length);
    setWord(words[i]);
  }, [words]);

  return { word, loading, error, pickWord, words };
}
