import { useState } from "react";
import {DragDropProvider} from '@dnd-kit/react';
//import { DndContext, DragOverlay } from '@dnd-kit/core';
import Draggable from './Draggable.jsx';
import Droppable from './Droppable.jsx';

import "./Appointment.css";

export default function Appointment() {
    //const [isDropped, setIsDropped] = useState(false);

    const todaysDateAndTime = new Date();

    return (
        <nav className="appointmentContainer">
            <section className="leftContainer">
left
            </section>
            <section className="rigthContainer">
                right
            </section> 
            <section className="bottomContainer">
                <button className="appointmentButton">Zapisz zmiany</button>
                <p>Status: zapisany/edytowany</p>
            </section> 
        </nav>
    );

    /*return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) return;

        const {target} = event.operation;
        setIsDropped(target?.id === 'droppable');
      }}
    >
      {!isDropped && <Draggable />}

      <Droppable id="droppable">
        {isDropped && <Draggable />}
      </Droppable>
    </DragDropProvider>












      <div className="dayContainer">
                uwu
            </div>
            <div className="dayContainer">
                uwu
            </div>
            <div className="dayContainer">
                uwu
            </div>
        {
            todaysDateAndTime.toLocaleString('pl-PL', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
            })
        }
  );*/
}