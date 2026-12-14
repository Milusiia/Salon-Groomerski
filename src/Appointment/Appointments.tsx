import { useState , useMemo} from "react";
import {DragDropProvider} from '@dnd-kit/react';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import Draggable from './Draggable.jsx';
import Droppable from './Droppable.jsx';

import Card from "./Card.jsx";
import "./Appointments.css";

const DAYS_COUNT = Number(16);
const HOURS = Array.from({ length: 9 }, (_, i) => 8 + i); // 8..16
const UNASSIGNED = "unassigned";//Left droppable

const pad = (n) => String(n).padStart(2, "0");
const toDateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toSlotId = (dateKey, hour) => `${dateKey}T${pad(hour)}:00`;

//Block Calculations
const totalDuration = (appointment) => appointment.services.reduce((sum, s) => sum + s.durationMin, 0);
const slotsNeeded = (appointment) => Math.max(1, Math.ceil(totalDuration(appointment) / 60));


const getOccupiedSlots = (startSlotId, count) => {
    const dateKey = startSlotId.slice(0, 10);
    const startHour = Number(startSlotId.slice(11, 13));
    if (startHour + count - 1 > HOURS[HOURS.length - 1]) return null;
    return Array.from({ length: count }, (_, i) => toSlotId(dateKey, startHour + i));
};



export default function Appointments() {
    const [appointmentDate, setAppointmentDate] = useState(new Date().toISOString().slice(0, 16));
    const [serviceSearch, setServiceSearch] = useState(String(""));
    
    const serviceList = 
    [
        {name: String("Golenie"), price: Number(50), durationMin: Number(30)},
        {name: String("Mycie"), price: Number(30), durationMin: Number(45)},
        {name: String("Strzyżenie"), price: Number(70), durationMin: Number(60)},
    ];
    const [serviceSelected, setServiceSelected] = useState(serviceList[0].name);
    const [serviceAdded, setServiceAdded] = useState([]);

    const [totalPrice, setTotalPrice] = useState(0);

    const [dogSearch, setDogSearch] = useState("");
    const clients = [
        {petName: "Chikanata", petId: "dog_id1", name: "Marek", id: "client_id16"},
        {petName: "Carmel", petId: "dog_id2", name: "Tadeusz", id: "client_id51"},
    ];
    const [dogSelected, setDogSelected] = useState(clients[0].petName);

    const [appointmentList, setAppointmentList] = useState([
        {
            id: 1,
            date: "2024-06-01T10:00",
            services: [
                {name: "Golenie", price: 50, durationMin: 30},
                {name: "Mycie", price: 30, durationMin: 45},
            ],
            client: {id: "client_id1", petName: "Chico", name: "Mateusz"},

        },
        {
            id: 2,
            date: "2026-06-01T12:00",
            services: [
                {name: "Golenie", price: 50, durationMin: 30},
                {name: "Mycie", price: 30, durationMin: 45},
            ],
            client: {id: "client_id2", petName: "Rener", name: "Tomasz"},

        }
    ]);

    const handleAddAppointment = () => {
        const newAppointment = {
            id: appointmentList.length + 1,
            date: appointmentDate,
            services: serviceAdded,
            client: clients.find(client => client.petName === dogSelected)
        };
        setAppointmentList(prev => [...prev, newAppointment]);
    };

    //---------------------------------------------------------------------------
    const days = useMemo(() => {
        return Array.from({ length: DAYS_COUNT }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() + i);
            return { key: toDateKey(d), date: d, isToday: i === 0 };
        });
    }, []);
    // { "2026-12-13T08:00": appointmentId, ... } 
    const [scheduled, setScheduled] = useState({});
    const scheduledIds = Object.values(scheduled);
    const unscheduledAppointments = appointmentList.filter((a) => !scheduledIds.includes(a.id));
    const findAppointment = (id) => appointmentList.find((a) => a.id === id);

    //---------------------------------------------------------------------------

     // { slotId: { appointmentId, isStart } } - wszystkie zajęte sloty, razem z "doklejonymi" kolejnymi godzinami
    const occupancy = {};
    for (const [slotId, appointmentId] of Object.entries(scheduled)) {
        const slots = getOccupiedSlots(slotId, slotsNeeded(findAppointment(appointmentId))) ?? [slotId];
        slots.forEach((id, i) => {
            occupancy[id] = { appointmentId, isStart: i === 0 };
        });
    }
    //---------------------------------------------------------------------------

    const [activeAppointment, setActiveAppointment] = useState(null);// Holded by Cursor

    const handleDragStart = (e) => {
        setActiveAppointment(findAppointment(e.active.id) ?? null);
    };

    const handleDragEnd = ({ active, over }) => {
        setActiveAppointment(null);
        if (!over) return; // upuszczone w próżni - nic się nie dzieje

        const appointmentId = active.id;
        const targetId = over.id;

        if (targetId !== UNASSIGNED) {
            const slots = getOccupiedSlots(targetId, slotsNeeded(findAppointment(appointmentId)));
            if (!slots) return; // wizyta nie mieści się do 16:00
            // któryś z potrzebnych slotów zajęty przez INNĄ wizytę -> odrzucamy
            const collides = slots.some((id) => occupancy[id] && occupancy[id].appointmentId !== appointmentId);
            if (collides) return;
        }

        setScheduled((prev) => {
            const next = { ...prev };
            // usuń wizytę ze starego slotu (jeśli gdzieś była)
            for (const slotId in next) {
                if (next[slotId] === appointmentId) delete next[slotId];
            }
            // wrzucenie z powrotem na listę po lewej = tylko usunięcie ze slotu
            if (targetId !== UNASSIGNED) next[targetId] = appointmentId;
            return next;
        });

        // data wizyty = slot, na który ją upuszczono
        if (targetId !== UNASSIGNED) {
            setAppointmentList((prev) =>
                prev.map((a) => (a.id === appointmentId ? { ...a, date: targetId } : a))
            );
        }
    };

    return (
        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <nav className="appointmentContainer">
            <section className="leftContainer">
                <b className="sub-text">Data i godzina wizyty</b>
                <input 
                    className="appointmentDateinput" 
                    type="datetime-local" 
                    value={appointmentDate}
                    onChange={(e) => {setAppointmentDate(e.target.value)}} 
                />
                <b className="sub-text">Usługi</b>
                <input type="search" name="searchService" id="searchService" placeholder="Wyszukaj usługe po nazwie..." 
                    onChange={(e) => {setServiceSearch(e.target.value);}}/>
                <select id="services" name="services" onChange={(e) => {setServiceSelected(e.target.value);}}>
                    {
                        serviceList.filter(service => service.name.includes(serviceSearch)).map((service, index) => {
                            return (
                                <option key={index} value={service.name}>{service.name} - {service.price}zł - {service.durationMin}min</option>
                            )
                        })
                    }
                </select>
                <button className="addServiceButton"
                    onClick={() => {
                        setServiceAdded(prev => {
                            const newServiceList = prev;
                            const newServiceObeject = serviceList.find(service => service.name === serviceSelected);
                            newServiceList.push(newServiceObeject);
                            setTotalPrice(prev => prev + newServiceObeject.price);
                            return newServiceList;
                        });
                    }}
                >
                    Dodaj usługę
                </button>
                <ul className="serviceList">
                    {
                        (serviceAdded.length === 0) ? <li>Brak dodanych usług</li> : 
                        
                        serviceAdded.map((service, index) => {
                            return (
                                <li key={index}>
                                    {service.name} - {service.price}zł - {service.durationMin}min
                                    <button className="removeServiceButton" onClick={() => {
                                        setServiceAdded(prev => {
                                            const newServiceList = prev.filter(s => s !== service);
                                            setTotalPrice(prev => prev - service.price);
                                            return newServiceList;
                                        });
                                    }}>
                                        Usuń
                                    </button>
                                </li>
                            )
                        })
                    }
                </ul>
                <b className="sub-text">Total Price: {totalPrice}zł</b>
                <label className="form-label" htmlFor="dogs">Klient:</label>
                <input type="search" name="searchDog" id="searchDog" placeholder="Wyszukaj psa..." value={dogSearch} onChange={(e) => setDogSearch(e.target.value)} />
                <select id="dogs" name="dogs" value={dogSelected} onChange={(e) => setDogSelected(e.target.value)}>
                    {
                        clients.filter(client => client.petName.includes(dogSearch)).map((client, index) => {
                            return (
                                <option key={index} value={client.petName}>{client.petName} - {client.name}</option>
                            )
                        })
                    }
                </select>
                <button className="addAppointment" disabled={serviceAdded.length === 0} onClick={handleAddAppointment}>
                    Dodaj wizytę
                </button>
                <div><hr/></div>
                <Droppable id={UNASSIGNED} className="appointmentList">
                    {
                        unscheduledAppointments.map((appointment) => (
                            <Draggable key={appointment.id} id={appointment.id}>
                                <Card appointment={appointment} />
                            </Draggable>
                        ))
                    }
                </Droppable>
            </section>
            <section className="rigthContainer">







                
                <div className="schedule">
                    <div className="scheduleRow scheduleHeader">
                        <div className="dayLabel"></div>
                        {HOURS.map((hour) => (
                            <div key={hour} className="hourLabel">{hour}:00</div>
                        ))}
                    </div>
                    {
                        days.map((day) => (
                            <div key={day.key} className={`scheduleRow ${day.isToday ? "today" : ""}`}>
                                <div className="dayLabel">
                                    {day.isToday ? "Dziś" : day.date.toLocaleDateString("pl-PL", { weekday: "short" })}
                                    <span>{day.date.toLocaleDateString("pl-PL", { day: "2-digit", month: "2-digit" })}</span>
                                </div>
                                {
                                    HOURS.map((hour) => {
                                        const slotId = toSlotId(day.key, hour);
                                        const occ = occupancy[slotId];
                                        const appointment = occ && findAppointment(occ.appointmentId);
                                        const isBlocked = occ && !occ.isStart; // dalsza godzina długiej wizyty
                                        return (
                                            <Droppable key={slotId} id={slotId} className={`cardPlaceholder ${isBlocked ? "blocked" : ""}`}>
                                                {
                                                    appointment && occ.isStart && (
                                                        <Draggable id={appointment.id}>
                                                            <Card compact appointment={appointment} />
                                                        </Draggable>
                                                    )
                                                }
                                                {
                                                    isBlocked && <span className="blockedLabel">{appointment.client.petName}</span>
                                                }
                                            </Droppable>
                                        );
                                    })
                                }
                            </div>
                        ))
                    }
                </div>




            </section>


            <section className="bottomContainer">
                <button className="appointmentButton">Zapisz zmiany</button>
                <p>Status: zapisany/edytowany</p>
            </section> 
        </nav>
        <DragOverlay>
            {activeAppointment ? <Card appointment={activeAppointment} /> : null}
        </DragOverlay>
        </DndContext>
    );
}