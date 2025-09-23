// import { useState, useEffect } from "react";
// import "./FlashcardsApp.css";

// export default function FlashcardsApp() {
//   const [cards, setCards] = useState(() => {
//     const saved = localStorage.getItem("flashcards");
//     return saved ? JSON.parse(saved) : [
//       { front: "Hello", back: "Xin chào" },
//       { front: "Book", back: "Sách" }
//     ];
//   });

//   const [mode, setMode] = useState("study");
//   const [quizIndex, setQuizIndex] = useState(0);
//   const [answer, setAnswer] = useState("");

//   // input để thêm thẻ mới
//   const [newFront, setNewFront] = useState("");
//   const [newBack, setNewBack] = useState("");

//   useEffect(() => {
//     localStorage.setItem("flashcards", JSON.stringify(cards));
//   }, [cards]);

//   const checkAnswer = () => {
//     if (answer.trim().toLowerCase() === cards[quizIndex].front.toLowerCase()) {
//       alert("✅ Chính xác!");
//     } else {
//       alert(`❌ Sai rồi! Đáp án đúng: ${cards[quizIndex].front}`);
//     }
//     setAnswer("");
//     setQuizIndex((quizIndex + 1) % cards.length);
//   };

//   const addCard = () => {
//     if (!newFront.trim() || !newBack.trim()) return;
//     setCards([...cards, { front: newFront.trim(), back: newBack.trim() }]);
//     setNewFront("");
//     setNewBack("");
//   };

//   return (
//     <div className="app-container">
//       <h1 className="title">📚 Flashcards App</h1>

//       <div className="mode-buttons">
//         <button 
//           className={mode === "study" ? "active" : ""} 
//           onClick={() => setMode("study")}
//         >
//           Study
//         </button>
//         <button 
//           className={mode === "quiz" ? "active" : ""} 
//           onClick={() => { setMode("quiz"); setQuizIndex(0); }}
//         >
//           Quiz
//         </button>
//       </div>

//       {/* FORM thêm thẻ */}
//       {mode === "study" && (
//         <div className="add-card-form">
//           <input 
//             type="text" 
//             placeholder="Front (EN)" 
//             value={newFront} 
//             onChange={(e) => setNewFront(e.target.value)} 
//           />
//           <input 
//             type="text" 
//             placeholder="Back (VI)" 
//             value={newBack} 
//             onChange={(e) => setNewBack(e.target.value)} 
//           />
//           <button onClick={addCard}>➕ Add Card</button>
//         </div>
//       )}

//       {/* HIỂN THỊ THẺ */}
//       {mode === "study" && (
//         <div className="card-list">
//           {cards.map((c, i) => (
//             <div key={i} className="flashcard">
//               <b>{c.front}</b> → {c.back}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* QUIZ: hỏi tiếng Việt, nhập tiếng Anh */}
//       {mode === "quiz" && cards.length > 0 && (
//         <div className="quiz-box">
//           <p className="quiz-question">Dịch sang tiếng Anh: <b>{cards[quizIndex].back}</b></p>
//           <input 
//             className="quiz-input"
//             value={answer} 
//             onChange={(e) => setAnswer(e.target.value)} 
//             placeholder="Type in English..."
//           />
//           <button className="submit-btn" onClick={checkAnswer}>Submit</button>
//         </div>
//       )}
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import "./FlashcardsApp.css";

export default function FlashcardsApp() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("flashcards");
    return saved
      ? JSON.parse(saved)
      : [
          { front: "Hello", back: "Xin chào" },
          { front: "Book", back: "Sách" },
          { front: "Dog", back: "Chó" },
        ];
  });

  const [mode, setMode] = useState("study");
  const [quizIndex, setQuizIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [shuffledCards, setShuffledCards] = useState([]);

  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");

  // lưu vào localStorage
  useEffect(() => {
    localStorage.setItem("flashcards", JSON.stringify(cards));
  }, [cards]);

  const startQuiz = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setQuizIndex(0);
    setMessage("");
    setMode("quiz");
  };

  const checkAnswer = () => {
    if (
      answer.trim().toLowerCase() ===
      shuffledCards[quizIndex].front.toLowerCase()
    ) {
      setMessage("✅ Chính xác!");
    } else {
      setMessage(`❌ Sai rồi! Đáp án đúng: ${shuffledCards[quizIndex].front}`);
    }
    setAnswer("");
    setTimeout(() => {
      setQuizIndex((prev) => (prev + 1) % shuffledCards.length);
      setMessage("");
    }, 1500);
  };

  const addCard = (e) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    setCards([...cards, { front: newFront, back: newBack }]);
    setNewFront("");
    setNewBack("");
  };

  const deleteCard = (index) => {
    if (window.confirm("Bạn có chắc muốn xóa thẻ này không?")) {
      const updated = cards.filter((_, i) => i !== index);
      setCards(updated);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">📚 Flashcards App</h1>

      <div className="mode-buttons">
        <button onClick={() => setMode("study")}>Study</button>
        <button onClick={startQuiz}>Quiz</button>
      </div>

      {mode === "study" && (
        <div>
          {cards.map((c, i) => (
            <div key={i} className="flashcard">
              <span>
                <b>{c.front}</b> → {c.back}
              </span>
              <button className="delete-btn" onClick={() => deleteCard(i)}>
                ❌ Xóa
              </button>
            </div>
          ))}

          <form onSubmit={addCard} className="add-form">
            <input
              placeholder="Tiếng Anh"
              value={newFront}
              onChange={(e) => setNewFront(e.target.value)}
            />
            <input
              placeholder="Tiếng Việt"
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
            />
            <button type="submit">➕ Thêm</button>
          </form>
        </div>
      )}

      {mode === "quiz" && shuffledCards.length > 0 && (
        <div className="quiz-box">
          <p className="quiz-question">
            Hãy nhập tiếng Anh cho: <b>{shuffledCards[quizIndex].back}</b>
          </p>
          <input
            className="quiz-input"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Nhập tiếng Anh..."
          />
          <button className="submit-btn" onClick={checkAnswer}>
            Submit
          </button>
          <p
            className="quiz-message"
            style={{ color: message.includes("✅") ? "green" : "red" }}
          >
            {message}
          </p>
        </div>
      )}
    </div>
  );
}

