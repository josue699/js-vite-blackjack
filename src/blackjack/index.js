
import { crearDeck, pedirCarta, valorCarta } from './usecase/index.js';

(() => {

    'use strict';

    const boton = {
        pedir: document.getElementById('btnPedir'),
        detener: document.getElementById('btnDetener'),
        nuevo: document.getElementById('btnNuevo')
    };

    const puntos =
        document.querySelectorAll('span');

    const contenedor = {
        jugador: document.getElementById('jugador-cartas'),
        computadora: document.getElementById('computadora-cartas')
    };

    let deck = [];

    let puntosJugadores = [];

    const tipos = ['C', 'D', 'H', 'S'],
        especiales = ['A', 'J', 'Q', 'K'];

    const iniciarJuego = (numJugadores = 2) => {
        deck = crearDeck(tipos, especiales);
        puntosJugadores = [];

        for (let i = 0; i < numJugadores; i++) {
            puntosJugadores.push(0);
        }
    };

    const crearImgCarta = (carta, contJugador) => {
        const img = document.createElement('img');

        img.src = `/cartas/${carta}.png`;
        img.classList.add('w-30');

        contJugador.append(img);
    };

    const acumularPuntos = (carta, turno) => {
        puntosJugadores[turno] += valorCarta(carta);
        puntos[turno].textContent = puntosJugadores[turno];
    };

    const botonColorBloqueo = (bloquear) => {
        boton.pedir.disabled = bloquear;
        boton.detener.disabled = bloquear;

        boton.detener.style.backgroundColor =
            bloquear ? 'red' : 'orange';

        boton.pedir.style.backgroundColor =
            bloquear ? 'red' : 'orange';
    };

    const mostrarResultado = () => {
        let mensaje;

        (puntosJugadores[0] > 21)
            ? mensaje = 'Perdiste'
            : (puntosJugadores[puntosJugadores.length - 1] > 21 ||
                puntosJugadores[0] > puntosJugadores[puntosJugadores.length - 1])
                ? mensaje = 'Ganaste'
                : (puntosJugadores[0] === puntosJugadores[puntosJugadores.length - 1])
                    ? mensaje = 'Empate'
                    : mensaje = 'Perdiste';

        setTimeout(() => alert(mensaje), 100);
    };

    boton.pedir.addEventListener('click', () => {

        const carta = pedirCarta(deck);

        acumularPuntos(carta, 0);
        crearImgCarta(carta, contenedor.jugador);

        if (puntosJugadores[0] >= 21) {
            botonColorBloqueo(true);

            turnoComputadora(puntosJugadores[0]);

            mostrarResultado();
        }
    });

    boton.detener.addEventListener('click', () => {
        botonColorBloqueo(true);

        turnoComputadora(puntosJugadores[0]);

        mostrarResultado();
    });

    boton.nuevo.addEventListener('click', () => {
        boton.nuevo.textContent = 'Nuevo Juego';

        iniciarJuego(2);

        // Puntaje
        puntos.forEach(puntaje => puntaje.textContent = 0);

        // Eliminar cartas
        contenedor.jugador.innerHTML = '';
        contenedor.computadora.innerHTML = '';

        botonColorBloqueo(false);
    });

})();
