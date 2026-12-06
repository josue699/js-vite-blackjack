export const pedirCarta = ( deck ) =>
    ( deck.length === 0 )
        ? alert( 'No hay cartas en la baraja')
        : deck.pop();