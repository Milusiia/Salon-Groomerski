export default function Card(props) {
    const totalMin = props.appointment.services.reduce((total, service) => total + service.durationMin, 0);
    if (props.compact) {
        return (
            <div className="appointmentChip">
                <b>{props.appointment.client.petName}</b>
                <span>{totalMin}min</span>
            </div>
        );
    }
    return (
        <div key={props.appointment.id} className="appointmentItem">
            <b>{new Date(props.appointment.date).toLocaleString('pl-PL', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
            })}
            </b>
            <b>Klient: {props.appointment.client.petName} - {props.appointment.client.name}</b>
        </div>
    );
}