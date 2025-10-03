// # IMPORT DEPENDENCES
import { useContext, useState, useEffect } from "react";
import { createPortal } from "react-dom";

// # IMPORT RESOURCES
import impiccato0 from "../assets/images/impiccato0.webp";
import impiccato1 from "../assets/images/impiccato1.webp";
import impiccato2 from "../assets/images/impiccato2.webp";
import impiccato3 from "../assets/images/impiccato3.webp";
import impiccato4 from "../assets/images/impiccato4.webp";
import impiccato5 from "../assets/images/impiccato5.webp";
import impiccato6 from "../assets/images/impiccato6.webp";

// # IMPORT CONTEXT
import { ErrorContext } from "../context/ErrorContext";

// # IMPORT COMPONENTS
import WordHandle from "../components/WordHandle";

export default function HomePage() {
  const { errorCount, endGame } = useContext(ErrorContext);
  const [imageImpiccato, setImageImpiccato] = useState(impiccato0);

  // --- GESTIONE IMMAGINE IMPICCATO
  useEffect(() => {
    switch (true) {
      case errorCount >= 6:
        setImageImpiccato(impiccato6);
        break;
      case errorCount === 5:
        setImageImpiccato(impiccato5);
        break;
      case errorCount === 4:
        setImageImpiccato(impiccato4);
        break;
      case errorCount === 3:
        setImageImpiccato(impiccato3);
        break;
      case errorCount === 2:
        setImageImpiccato(impiccato2);
        break;
      case errorCount === 1:
        setImageImpiccato(impiccato1);
        break;
      default:
        setImageImpiccato(impiccato0);
    }
  }, [errorCount]);

  return (
    <div className="sfondo-dark">
      <header className="page-title">
        <h1>Il Gioco dell'Impiccato</h1>
      </header>

      <main className="content">
        <div>
          <img className="py-5" src={imageImpiccato} alt="impiccato" />
        </div>
        {!endGame ? <WordHandle /> : <h1>Hai perso!</h1>}
      </main>
    </div>
  );
}
