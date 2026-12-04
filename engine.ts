const MAKS_ENERGIA: number = 13
const pokoje: string[] = ["Cele","Magazyn","Lobby","Ściany budynku","Plaża","Nieznane pomieszczenie"];
interface Stan {
    pokoj: number;
    energia: number;
    karta: boolean;
    kluczyki: boolean;
    bron: boolean;
    lostFight: boolean;
    didFightOccur: boolean;
    koniec: boolean;
    wygrana: boolean;
} 

const stan: Stan = {
    pokoj: 1,
    energia: MAKS_ENERGIA,
    karta: false,
    kluczyki: false,
    bron: false,
    lostFight: false,
    didFightOccur: false,
    koniec: false,
    wygrana: false
};