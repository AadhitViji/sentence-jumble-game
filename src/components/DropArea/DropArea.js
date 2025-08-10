import { useDrop } from 'react-dnd';
import Word from '../Word/Word';

const DropArea = ({ droppedWords, onDrop, onRemove, moveWord }) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'word',
    drop: (item) => onDrop(item),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      style={{
        minHeight: '100px',
        border: `2px dashed ${isOver ? 'green' : '#ccc'}`,
        borderRadius: '4px',
        padding: '16px',
        margin: '16px 0',
        backgroundColor: isOver ? '#f0fff0' : '#fff',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.2s',
      }}
    >
      {droppedWords.length === 0 && !isOver ? (
        <p style={{ 
          width: '100%', 
          textAlign: 'center', 
          color: '#999',
          margin: 0
        }}>
          Drag words here to form the correct sentence
        </p>
      ) : (
        droppedWords.map((wordObj, index) => (
          <Word 
            key={wordObj.id} 
            word={wordObj.word} 
            id={wordObj.id}
            index={index}
            moveWord={moveWord}
            onRemove={() => onRemove(wordObj.id)}
            isInDropArea={true}
          />
        ))
      )}
    </div>
  );
};

export default DropArea;