"use strict";
const MAKS_ENERGIA = 13;
const pokoje = ["Cele", "Magazyn", "Lobby", "Ściany bydunku", "Plaża", "Nieznane pomieszczenie"];
const stan = {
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
