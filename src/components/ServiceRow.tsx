interface ServiceRowProps {
    usluga: {
        id: number;
        name: string;
        price: number;
        durationMin: number;
        category: string;
    };
    onUsun: (id: number) => void;
}

function ServiceRow({ usluga, onUsun }: ServiceRowProps) {
    return (
        <tr>
            <td>{usluga.name}</td>
            <td>{usluga.durationMin} min</td>
            <td>{usluga.price} zł</td>
            <td>
                <button onClick={() => onUsun(usluga.id)}>
                    Usuń
                </button>
            </td>
        </tr>
    );
}

export default ServiceRow;