import {useDraggable} from '@dnd-kit/core';

export default function Draggable(props){
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: props.id,
  });

  const style = transform ? {
    padding: '0px',
    margin: '0px',
    visibility : 'hidden',
  } : undefined;

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {props.children}
    </div>
  );
}