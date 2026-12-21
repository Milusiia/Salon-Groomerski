import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState, AppDispatch } from "../Redux/store"
import {
    pobierzUslugi,
    dodajUsluge,
    usunUsluge
} from "../Redux/servicesSlice"
import FilterSortBar from "../components/FilterSortBar"
import ServiceRow from "../components/ServiceRow"
import "./Services.css"

function Services() {
    const dispatch = useDispatch<AppDispatch>()
    const uslugi = useSelector((state: RootState) => state.services.lista)
    const loading = useSelector((state: RootState) => state.services.loading)

    const [nazwa, setNazwa] = useState("")
    const [cena, setCena] = useState("")
    const [czas, setCzas] = useState("")
    const [kategoria, setKategoria] = useState("")

    const [szukanaNazwa, setSzukanaNazwa] = useState("")
    const [sortowanie, setSortowanie] = useState("")

    useEffect(() => {
        dispatch(pobierzUslugi())
    }, [dispatch])

    const dodaj = () => {
        if (
            nazwa.trim() === "" ||
            Number(cena) <= 0 ||
            Number(czas) <= 0 ||
            kategoria.trim() === ""
        ) {
            alert("Uzupełnij poprawnie wszystkie pola.")
            return
        }

        dispatch(dodajUsluge({
            name: nazwa,
            price: Number(cena),
            durationMin: Number(czas),
            category: kategoria
        }))

        setNazwa("")
        setCena("")
        setCzas("")
        setKategoria("")
    }

    const posortowaneUslugi = [...uslugi]
        .filter(usluga =>
            usluga.name.toLowerCase().includes(szukanaNazwa.toLowerCase())
        )
        .sort((a, b) => {
            if (sortowanie === "rosnaco") return a.price - b.price
            if (sortowanie === "malejaco") return b.price - a.price
            return 0
        })

    return (
        <div className="servicesContainer">
            <h1>Cennik usług</h1>

            <h2>Dodaj usługę</h2>

            <div className="servicesForm">
                <input
                    placeholder="Nazwa usługi"
                    value={nazwa}
                    onChange={e => setNazwa(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Cena"
                    value={cena}
                    onChange={e => setCena(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Czas trwania (min)"
                    value={czas}
                    onChange={e => setCzas(e.target.value)}
                />

                <input
                    placeholder="Kategoria"
                    value={kategoria}
                    onChange={e => setKategoria(e.target.value)}
                />

                <button onClick={dodaj}>Dodaj usługę</button>
            </div>

            <h2>Lista usług</h2>

            <div className="servicesFilters">
                <FilterSortBar
                    searchValue={szukanaNazwa}
                    searchLabel="Szukaj usługi"
                    searchPlaceholder="Wpisz nazwę usługi..."
                    sortValue={sortowanie}
                    sortLabel="Sortuj według ceny"
                    sortOptions={[
                        { value: "rosnaco", label: "Cena rosnąco" },
                        { value: "malejaco", label: "Cena malejąco" }
                    ]}
                    onFilterChange={setSzukanaNazwa}
                    onSortChange={setSortowanie}
                />
            </div>

            {loading ? (
                <p>Ładowanie usług...</p>
            ) : (
                <table className="servicesTable">
                    <thead>
                        <tr>
                            <th>Nazwa</th>
                            <th>Czas trwania</th>
                            <th>Cena</th>
                            <th>Akcje</th>
                        </tr>
                    </thead>

                    <tbody>
                        {posortowaneUslugi.map(usluga => (
                            <ServiceRow
                                key={usluga.id}
                                usluga={usluga}
                                onUsun={(id) => dispatch(usunUsluge(id))}
                            />
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default Services