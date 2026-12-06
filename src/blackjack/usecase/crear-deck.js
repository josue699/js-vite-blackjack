import _ from "underscore";

export const crearDeck = ( cartaNormal, cartaEspecial ) => {
    const deck = [];

    // creamos tipos
    for ( let i = 2; i <= 10 ; i++ ){
        for ( let tipoCarta of cartaNormal ) {
            deck.push( i + tipoCarta )
        }
    }

    // creamos especiales
    for ( let tipoCarta of cartaNormal ) {
        for ( let tipoEspecial of cartaEspecial ) {
            deck.push( tipoEspecial + tipoCarta )
        }
    }

    return _.shuffle( deck );
};