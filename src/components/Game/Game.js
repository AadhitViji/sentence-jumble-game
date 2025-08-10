import { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Word from '../Word/Word';
import DropArea from '../DropArea/DropArea';

const Game = () => {
  const originalSentence = "She is happy";
  const correctOrder = originalSentence.split(' ');
  
  const [jumbledWords] = useState(
    [...correctOrder]
      .sort(() => Math.random() - 0.5)
      .map((word, index) => ({ id: `word-${index}-${word}`, word }))
  );

  const [droppedWords, setDroppedWords] = useState([]);
  const [message, setMessage] = useState('');

  const handleDrop = (item) => {
    if (!droppedWords.some(dw => dw.id === item.id)) {
      setDroppedWords([...droppedWords, item]);
    }
  };

  const handleRemove = (id) => {
    setDroppedWords(droppedWords.filter(word => word.id !== id));
    setMessage('');
  };

  const moveWord = (dragIndex, hoverIndex) => {
    const newWords = [...droppedWords];
    const [removed] = newWords.splice(dragIndex, 1);
    newWords.splice(hoverIndex, 0, removed);
    setDroppedWords(newWords);
  };

  const checkAnswer = () => {
    const userAnswer = droppedWords.map(word => word.word).join(' ');
    const correctAnswer = correctOrder.join(' ');
    
    setMessage(
      userAnswer === correctAnswer 
        ? 'Correct! Well done!' 
        : 'Incorrect. Try again!'
    );
  };

  const resetGame = () => {
    setDroppedWords([]);
    setMessage('');
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ 
        maxWidth: '800px', 
        margin: '0 auto', 
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1 style={{ color: '#333', textAlign: 'center' }}>Sentence Jumble Game</h1>
        <p style={{ textAlign: 'center', marginBottom: '20px' }}>Arrange the words in the correct order:</p>
        
        <div style={{ 
          margin: '20px 0', 
          minHeight: '60px',
          backgroundColor: '#f9f9f9',
          padding: '15px',
          borderRadius: '8px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          alignItems: 'center'
        }}>
          {jumbledWords.map((wordObj) => (
            !droppedWords.some(word => word.id === wordObj.id) && (
              <Word key={wordObj.id} word={wordObj.word} id={wordObj.id} />
            )
          ))}
        </div>

        <DropArea 
          droppedWords={droppedWords} 
          onDrop={handleDrop}
          onRemove={handleRemove}
          moveWord={moveWord}
        />

        <div style={{ 
          margin: '20px 0',
          display: 'flex',
          justifyContent: 'center',
          gap: '10px'
        }}>
          <button 
            onClick={checkAnswer}
            style={{
              padding: '10px 20px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Check Answer
          </button>
          <button 
            onClick={resetGame}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Reset
          </button>
        </div>

        {message && (
          <div 
            style={{
              padding: '15px',
              margin: '20px 0',
              backgroundColor: message.startsWith('Correct') ? '#dff0d8' : '#f2dede',
              border: `1px solid ${message.startsWith('Correct') ? '#d6e9c6' : '#ebccd1'}`,
              color: message.startsWith('Correct') ? '#3c763d' : '#a94442',
              borderRadius: '4px',
              textAlign: 'center',
              fontSize: '18px'
            }}
          >
            {message}
          </div>
        )}
      </div>
    </DndProvider>
  );
};

export default Game;