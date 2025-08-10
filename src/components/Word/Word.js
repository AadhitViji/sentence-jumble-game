import { useDrag, useDrop } from 'react-dnd';
import { useRef } from 'react';

const Word = ({ word, id, index, moveWord, onRemove, isInDropArea }) => {
  const ref = useRef(null);
  
  const [{ isDragging }, drag] = useDrag({
    type: 'word',
    item: { id, index, word },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'word',
    hover(item, monitor) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      
      if (dragIndex === hoverIndex) return;
      
      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleX = (hoverBoundingRect.right - hoverBoundingRect.left) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientX = clientOffset.x - hoverBoundingRect.left;
      
      if (dragIndex < hoverIndex && hoverClientX < hoverMiddleX) return;
      if (dragIndex > hoverIndex && hoverClientX > hoverMiddleX) return;
      
      moveWord(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  drag(drop(ref));

  const handleClick = (e) => {
    if (isInDropArea && onRemove) {
      e.stopPropagation();
      onRemove();
    }
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      style={{
        opacity: isDragging ? 0.5 : 1,
        padding: '8px 16px',
        margin: '4px',
        backgroundColor: isInDropArea ? '#e3f2fd' : '#f0f0f0',
        borderRadius: '4px',
        cursor: 'move',
        display: 'inline-block',
        border: isInDropArea ? '1px solid #90caf9' : '1px solid #ddd',
        fontSize: '16px',
        minWidth: '40px',
        textAlign: 'center',
        boxShadow: isInDropArea ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
        transition: 'all 0.2s',
        visibility: isDragging ? 'hidden' : 'visible',
      }}
    >
      {word}
    </div>
  );
};

export default Word;