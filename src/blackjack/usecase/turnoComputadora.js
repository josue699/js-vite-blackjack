import {pedirCarta} from "./pedir-carta.js";

const turnoComputadora = ( puntosJugador ) => {
    do {
        const carta = pedirCarta(deck);

        acumularPuntos(carta, puntosJugadores.length - 1);

        crearImgCarta(carta, contenedor.computadora);

        if (puntosJugadores[puntosJugadores.length - 1] > 21) break;

    }
    while ( ( puntosJugadores[puntosJugadores.length - 1] < puntosJugador ) && ( puntosJugador <= 21 ) );
};