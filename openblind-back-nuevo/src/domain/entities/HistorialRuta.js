class HistorialRuta {
    constructor({
        idRuta,
        userIdUser,
        origen,
        destino,
        fecha,
        esFavorita = false,
        duracion,
        distancia,
        tipoTransporte
    }) {
        this.idRuta = idRuta;
        this.userIdUser = userIdUser;
        this.origen = origen;
        this.destino = destino;
        this.fecha = fecha;
        this.esFavorita = esFavorita === true;
        this.duracion = duracion;
        this.distancia = distancia;
        this.tipoTransporte = tipoTransporte;
    }

    marcarComoFavorita() {
        this.esFavorita = true;
        return this;
    }

    desmarcarComoFavorita() {
        this.esFavorita = false;
        return this;
    }

    obtenerDescripcion() {
        return `${this.origen} → ${this.destino}`;
    }

    obtenerDuracionEnMinutos() {
        if (!this.duracion) return null;
        // Si duracion está en segundos
        if (typeof this.duracion === 'number') {
            return Math.round(this.duracion / 60);
        }
        return this.duracion;
    }

    obtenerDistanciaEnKm() {
        if (!this.distancia) return null;
        // Si distancia está en metros
        if (typeof this.distancia === 'number' && this.distancia > 1000) {
            return (this.distancia / 1000).toFixed(2);
        }
        return this.distancia;
    }

    esReciente() {
        if (!this.fecha) return false;
        const fechaRuta = new Date(this.fecha);
        const ahora = new Date();
        const diferenciaDias = (ahora - fechaRuta) / (1000 * 60 * 60 * 24);
        return diferenciaDias <= 7; // Reciente si es de los últimos 7 días
    }

    toJSON() {
        return {
            idRuta: this.idRuta,
            userIdUser: this.userIdUser,
            origen: this.origen,
            destino: this.destino,
            fecha: this.fecha,
            esFavorita: this.esFavorita,
            duracion: this.duracion,
            distancia: this.distancia,
            tipoTransporte: this.tipoTransporte,
            descripcion: this.obtenerDescripcion(),
            duracionMinutos: this.obtenerDuracionEnMinutos(),
            distanciaKm: this.obtenerDistanciaEnKm(),
            esReciente: this.esReciente()
        };
    }
}

module.exports = HistorialRuta;
