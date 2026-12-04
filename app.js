"use strict";
function wypiszEnergie(energy) {
    const l = document.getElementById("stanEnergii");
    l.textContent = energy;
}
function wypiszAkcje(action) {
    const l = document.getElementById("mozliwaAkcja");
    l.textContent = action;
}
function wypiszStanGry(game) {
    const l = document.getElementById("stanGry");
    l.textContent = game;
}
function wypiszBlad(error) {
    const l = document.getElementById("blad");
    l.textContent = error;
}
function wyczyscBlad() {
    const l = document.getElementById("blad");
    l.textContent = "";
}
function wyczyscStatus() {
    const l = document.getElementById("statusGry");
    l.textContent = "";
}
function wyczyscEkran() {
    wypiszAkcje("");
    wyczyscBlad();
    wypiszStanGry("");
    wypiszStatus("");
}
function wykonajAkcje() {
    const p = document.getElementById("poleAkcji");
    const t = p.value.trim().toLowerCase();
    p.value = "";
    akcja(t);
}
function wypiszStatus(status) {
    const l = document.getElementById("statusGry");
    l.textContent = status;
}
document.getElementById("poleAkcji").addEventListener("keydown", (e) => {
    if (e.key === "Enter")
        wykonajAkcje();
});
let gra;
function start() {
    gra = { ...stan };
    stanEnergii();
    wyczyscEkran();
    console.log("UCIECZKA Z WYSPY. Epsztojek wraca za 13 tur.");
    pomoc();
}
function zakonczTure() {
    gra.energia--;
    stanEnergii();
    if (gra.lostFight) {
        gra.koniec = true;
        wypiszStanGry("Zrestartuj gre przy użyciu start() aby spróbować jeszcze raz...");
        return;
    }
    if (gra.wygrana) {
        wypiszStanGry("WYGRANA! Odpłynąłeś motorówką z wyspy Jot.E. Mozesz wrocic do domu.");
        return;
    }
    else if (gra.energia === 0) {
        gra.koniec = true;
        wypiszStanGry("PRZEGRANA. Nie uciekłeś na czas z wyspy. Wpisz start().");
        return;
    }
    else if (gra.energia > 0 && !gra.lostFight) {
        stanEnergii();
        return;
    }
}
// SEKCJA A — INFORMACJE I MAPA
function nazwaPokoju(numer) {
    switch (numer) {
        case 1:
            return pokoje[0];
        case 2:
            return pokoje[1];
        case 3:
            return pokoje[2];
        case 4:
            return pokoje[3];
        default:
            return pokoje[4];
    }
}
function pomoc() {
    console.log("Dostępne komendy: ");
    console.log('1. start() -> rozpoczyna na nowo rozgrywke');
    console.log('2. pomoc() -> wyświetla na nowo dostępne komendy i ważne zasady');
    console.log('3. status() -> wyświetla status rozgrywki');
    console.log('4. mapa() -> Wyświetla spis pokoi oraz pokój, w którym obecnie jesteś');
    console.log('5. rozejrzyj() -> Wyświetla informacje o pokoju, w którym obecnie jesteś');
    console.log('6. idz("prawo"), idz("lewo") -> Wykonuje akcje ruchu i kończy ture');
    console.log('7. akcja("karta"), akcja("sekret"), akcja("kluczyki"), akcja("ucieczka") -> Wykonuje interakcje');
    console.log(`W tej wersji gry zle wykonany ruch rowniez zuzywa energie`);
    console.log(`[] -> pozostała energia, {} -> zużyta energia`);
}
function stanEnergii() {
    let en = '[]'.repeat(gra.energia);
    let depleted = '{}'.repeat(13 - gra.energia);
    wypiszEnergie(`Pozostała energia: ${en}${depleted}`);
}
function pokazStatus() {
    wypiszStatus(`Aktualny status: 
      Pokój: ${nazwaPokoju(gra.pokoj)} |  
      Pozostała energia: ${gra.energia} | 
      Posiadane przedmioty: ${gra.karta ? 'karta' : ''} ${gra.kluczyki ? 'kluczyki' : ''} | 
      Stan gry: ${gra.koniec ? 'Gra zakonczona' : 'Gra w trakcie'} | 
      ${gra.bron ? 'Posiadasz bron' : ''}`);
}
function mapa() {
    for (let i = 1; i <= 5; i++) {
        console.log(`${nazwaPokoju(i)} ${i == gra.pokoj ? "-> Aktualny pokoj" : ""}`);
    }
    console.log("Naprzemiennie poruszaj sie lewo i prawo zaleznie od parzystosci pokoju. Ruch w zla strone cofa cie o jeden pokoj");
}
function rozejrzyj() {
    switch (gra.pokoj) {
        case 1:
            wypiszAkcje("W tym pokoju nie ma przedmiotów");
            break;
        case 2:
            wypiszAkcje(`${!gra.karta ? "Karta leży na biurku" : "Karta została już zebrana"}`);
            break;
        case 3:
            wypiszAkcje(`${!gra.kluczyki ? "Kluczyki leżą na półce" : "Kluczyki zostały już zabrane"}`);
            break;
        case 4:
            if (!gra.karta) {
                wypiszAkcje("Potrzebna jest ci karta, aby dostać się do poziomu: Ściany budynku");
                gra.pokoj -= 1;
            }
            else {
                if (!gra.didFightOccur) {
                    wypiszAkcje("Cos jest nie tak...");
                    setTimeout(() => {
                        wypiszAkcje("Epsztojka pojawia się przed tobą, zasłania ci drogę do motorówki... musicie walczyć");
                        setTimeout(() => {
                            if (gra.bron) {
                                wypiszAkcje("Posiadałeś broń! Epe na jej widok uciekł, a dla ciebie droga jest wolna!");
                                gra.didFightOccur = true;
                            }
                            else {
                                setTimeout(() => {
                                    wypiszAkcje("Twoje szanse na sukces wynoszą 25%...");
                                    let num = Math.floor(Math.random() * (100 - 1) + 1);
                                    setTimeout(() => {
                                        if (num >= 75) {
                                            wypiszAkcje("Udało sie! Szybko, masz czas aby uciec!!!");
                                            gra.didFightOccur = true;
                                            zakonczTure();
                                        }
                                        else {
                                            wypiszAkcje("...Przegrałeś pojedynek... Trafiasz spowrotem do celi.");
                                            gra.lostFight = true;
                                            zakonczTure();
                                        }
                                    }, 1000);
                                }, 1000);
                            }
                            setTimeout(() => {
                                zakonczTure();
                            }, 2000);
                        }, 1000);
                    }, 1500);
                }
                else
                    wypiszAkcje("Jestes już blisko plaży, przypomnij sobie czy napewno posiadasz kartę aby się na nią dostać..."
                        + "Przydadzą się rownież kluczyki do motorówki aby raz na zawsze stąd uciec.");
            }
            break;
        case 5:
            if (!gra.kluczyki)
                wypiszAkcje("Aby uciec, potrzebujesz kluczyków");
            else
                wypiszAkcje("Możesz uciec z wyspy, użyj akcja('ucieczka')!");
            break;
        default:
            wypiszBlad("Nieznane pomieszczenie");
    }
}
function idz(kierunek) {
    wyczyscStatus();
    wyczyscBlad();
    if (gra.energia === 0) {
        return;
    }
    if (gra.lostFight === true) {
        return;
    }
    if (gra.koniec === true) {
        return;
    }
    let nastepnyPokoj = gra.pokoj;
    switch (kierunek) {
        case "prawo": {
            if (gra.pokoj % 2 == 0 && gra.pokoj < 5)
                nastepnyPokoj += 1;
            else if (gra.pokoj % 2 == 1)
                nastepnyPokoj -= 1;
            if (nastepnyPokoj == 0) {
                wypiszBlad("Napotkales sciane!");
                nastepnyPokoj = 1;
            }
            zakonczTure();
            break;
        }
        case "lewo": {
            if (gra.pokoj % 2 == 1 && gra.pokoj <= 5)
                nastepnyPokoj += 1;
            else if (gra.pokoj % 2 == 0)
                nastepnyPokoj -= 1;
            if (nastepnyPokoj == 0) {
                wypiszBlad("Napotkales sciane!");
                nastepnyPokoj = 1;
            }
            if (nastepnyPokoj == 6) {
                wypiszBlad("Idziesz w złym kierunku...");
                nastepnyPokoj = 5;
            }
            zakonczTure();
            break;
        }
        default: {
            wypiszBlad("Nieznany kierunek! Sprobuj jeszcze raz.");
            return;
        }
    }
    gra.pokoj = nastepnyPokoj;
    if (gra.energia === 0) {
        return;
    }
    rozejrzyj();
}
// SEKCJA C — PRZEDMIOTY I WYGRANA
function akcja(co) {
    wyczyscStatus();
    wyczyscBlad();
    if (gra.koniec) {
        wypiszBlad("Gra została zakończona, brak możliwości wykonania akcji");
        return;
    }
    switch (co) {
        case "karta":
            if (!gra.karta && gra.pokoj == 2) {
                wypiszAkcje("Podniesiono karte! Czujesz ze cos tutaj jeszcze moze byc...");
                zakonczTure();
                if (!gra.koniec)
                    gra.karta = true;
            }
            else if (gra.karta && gra.pokoj == 2) {
                wypiszBlad("Podniesiono juz karte");
            }
            else if (gra.pokoj != 2) {
                wypiszBlad("Akcja wykonana w niewlasciwym pokokju");
            }
            break;
        case "kluczyki":
            if (!gra.kluczyki && gra.pokoj == 3) {
                wypiszAkcje("Podniesiono kluczyki!");
                zakonczTure();
                if (!gra.koniec)
                    gra.kluczyki = true;
            }
            else if (gra.kluczyki && gra.pokoj == 3) {
                wypiszBlad("Podniesiono juz kluczyki");
            }
            else if (gra.pokoj != 3) {
                wypiszBlad("Akcja wykonana w niewlasciwym pokokju");
            }
            break;
        case "ucieczka":
            if (gra.kluczyki && gra.pokoj == 5) {
                gra.wygrana = true;
                gra.koniec = true;
                zakonczTure();
            }
            else if (gra.pokoj != 5) {
                wypiszBlad("Akcja wykonana w niewlasciwym pokokju");
            }
            else {
                wypiszAkcje("Do ucieczki potrzebujesz kluczyków");
            }
            break;
        case "sekret":
            if (gra.pokoj == 2 && !gra.bron) {
                let num = Math.floor(Math.random() * (100 - 1) + 1);
                if (num > 80) {
                    wypiszAkcje("Znalazles sekretna bron na epsztojke!");
                    gra.bron = true;
                }
                else
                    wypiszAkcje("Nic nie znalazles... ale możesz szukać dalej!");
                zakonczTure();
            }
            else if (gra.pokoj == 2 && gra.bron)
                wypiszAkcje("Znalazłeś już broń! Nie ma tutaj już innych przedmiotów");
            else
                wypiszBlad("Akcja wykonana w złym pokoju");
            break;
        default:
            wypiszBlad("Nieznany przedmiot");
            break;
    }
}
function exportJSON() {
    const jsonString = JSON.stringify(gra);
    return jsonString;
}
function importJSON(text) {
    let data;
    try {
        data = JSON.parse(text);
        if (data === null || typeof data !== "object") {
            return false;
        }
    }
    catch (e) {
        throw new Error("Zle dane importu.");
    }
    if (!Number.isInteger(data.pokoj) || data.pokoj < 1 || data.pokoj > 5) {
        return false;
    }
    if (!Number.isInteger(data.energia) || data.energia < 0 || data.energia > 13) {
        return false;
    }
    if (typeof data.karta !== "boolean") {
        return false;
    }
    if (typeof data.kluczyki !== "boolean") {
        return false;
    }
    if (typeof data.bron !== "boolean") {
        return false;
    }
    if (typeof data.lostFight !== "boolean") {
        return false;
    }
    if (typeof data.didFightOccur !== "boolean") {
        return false;
    }
    if (typeof data.koniec !== "boolean") {
        return false;
    }
    if (typeof data.wygrana !== "boolean") {
        return false;
    }
    gra.pokoj = data.pokoj;
    gra.energia = data.energia;
    gra.karta = data.karta;
    gra.kluczyki = data.kluczyki;
    gra.bron = data.bron;
    gra.lostFight = data.lostFight;
    gra.didFightOccur = data.didFightOccur;
    gra.koniec = data.koniec;
    gra.wygrana = data.wygrana;
    return true;
}
start();
