class TarjetaMedica {
    constructor({
        idTarjeta,
        userIdUser,
        nombresCompletos,
        tipoSangre,
        alergias,
        condicionesMedicas,
        medicamentos,
        contactoEmergenciaNombre,
        contactoEmergenciaTelefono,
        numeroIdentificacion,
        createTarjeta,
        updateTarjeta
    }) {
        this.idTarjeta = idTarjeta;
        this.userIdUser = userIdUser;
        this.nombresCompletos = nombresCompletos;
        this.tipoSangre = this.validarTipoSangre(tipoSangre);
        this.alergias = alergias;
        this.condicionesMedicas = condicionesMedicas;
        this.medicamentos = medicamentos;
        this.contactoEmergenciaNombre = contactoEmergenciaNombre;
        this.contactoEmergenciaTelefono = contactoEmergenciaTelefono;
        this.numeroIdentificacion = numeroIdentificacion;
        this.createTarjeta = createTarjeta;
        this.updateTarjeta = updateTarjeta;
    }

    validarTipoSangre(tipo) {
        const tiposPermitidos = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
        return tiposPermitidos.includes(tipo) ? tipo : null;
    }

    tieneAlergias() {
        return this.alergias && this.alergias.trim().length > 0;
    }

    tieneCondicionesMedicas() {
        return this.condicionesMedicas && this.condicionesMedicas.trim().length > 0;
    }

    tomaMedicamentos() {
        return this.medicamentos && this.medicamentos.trim().length > 0;
    }

    tieneContactoEmergencia() {
        return this.contactoEmergenciaNombre && this.contactoEmergenciaTelefono;
    }

    esInformacionCompleta() {
        return !!(
            this.nombresCompletos &&
            this.tipoSangre &&
            this.tieneContactoEmergencia()
        );
    }

    generarResumenEmergencia() {
        let resumen = `Nombre: ${this.nombresCompletos}\n`;
        resumen += `Tipo de Sangre: ${this.tipoSangre || 'No especificado'}\n`;

        if (this.tieneAlergias()) {
            resumen += `⚠️ ALERGIAS: ${this.alergias}\n`;
        }

        if (this.tieneCondicionesMedicas()) {
            resumen += `Condiciones: ${this.condicionesMedicas}\n`;
        }

        if (this.tomaMedicamentos()) {
            resumen += `Medicamentos: ${this.medicamentos}\n`;
        }

        if (this.tieneContactoEmergencia()) {
            resumen += `Contacto: ${this.contactoEmergenciaNombre} - ${this.contactoEmergenciaTelefono}`;
        }

        return resumen;
    }

    // Para código QR
    generarDatosQR() {
        return {
            nombre: this.nombresCompletos,
            tipoSangre: this.tipoSangre,
            alergias: this.alergias || 'Ninguna',
            contacto: this.contactoEmergenciaTelefono,
            id: this.numeroIdentificacion
        };
    }

    toJSON() {
        return {
            idTarjeta: this.idTarjeta,
            userIdUser: this.userIdUser,
            nombresCompletos: this.nombresCompletos,
            tipoSangre: this.tipoSangre,
            alergias: this.alergias,
            condicionesMedicas: this.condicionesMedicas,
            medicamentos: this.medicamentos,
            contactoEmergenciaNombre: this.contactoEmergenciaNombre,
            contactoEmergenciaTelefono: this.contactoEmergenciaTelefono,
            numeroIdentificacion: this.numeroIdentificacion,
            createTarjeta: this.createTarjeta,
            updateTarjeta: this.updateTarjeta,
            esInformacionCompleta: this.esInformacionCompleta(),
            tieneAlergias: this.tieneAlergias(),
            tieneCondicionesMedicas: this.tieneCondicionesMedicas()
        };
    }
}

module.exports = TarjetaMedica;
