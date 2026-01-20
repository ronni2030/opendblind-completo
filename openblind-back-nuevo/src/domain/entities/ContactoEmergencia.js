class ContactoEmergencia {
    constructor({
        idContactoEmergencia,
        idCliente,
        nombreContacto,
        apellidoContacto,
        telefonoContacto,
        parentesco,
        esPrincipal = false,
        createContactoEmergencia,
        updateContactoEmergencia
    }) {
        this.idContactoEmergencia = idContactoEmergencia;
        this.idCliente = idCliente;
        this.nombreContacto = nombreContacto;
        this.apellidoContacto = apellidoContacto;
        this.telefonoContacto = this.validarTelefono(telefonoContacto);
        this.parentesco = this.validarParentesco(parentesco);
        this.esPrincipal = esPrincipal === true;
        this.createContactoEmergencia = createContactoEmergencia;
        this.updateContactoEmergencia = updateContactoEmergencia;
    }

    validarTelefono(telefono) {
        if (!telefono) return null;
        // Remover caracteres no numéricos excepto + al inicio
        const telefonoLimpio = telefono.toString().replace(/[^\d+]/g, '');
        return telefonoLimpio;
    }

    validarParentesco(parentesco) {
        const parentescosPermitidos = [
            'madre', 'padre', 'hermano', 'hermana',
            'hijo', 'hija', 'abuelo', 'abuela',
            'tio', 'tia', 'primo', 'prima',
            'esposo', 'esposa', 'pareja',
            'amigo', 'vecino', 'cuidador', 'otro'
        ];
        return parentescosPermitidos.includes(parentesco?.toLowerCase())
            ? parentesco.toLowerCase()
            : 'otro';
    }

    obtenerNombreCompleto() {
        return `${this.nombreContacto} ${this.apellidoContacto}`.trim();
    }

    marcarComoPrincipal() {
        this.esPrincipal = true;
        return this;
    }

    desmarcarComoPrincipal() {
        this.esPrincipal = false;
        return this;
    }

    tieneNumeroValido() {
        return this.telefonoContacto && this.telefonoContacto.length >= 7;
    }

    toJSON() {
        return {
            idContactoEmergencia: this.idContactoEmergencia,
            idCliente: this.idCliente,
            nombreContacto: this.nombreContacto,
            apellidoContacto: this.apellidoContacto,
            telefonoContacto: this.telefonoContacto,
            parentesco: this.parentesco,
            esPrincipal: this.esPrincipal,
            nombreCompleto: this.obtenerNombreCompleto(),
            createContactoEmergencia: this.createContactoEmergencia,
            updateContactoEmergencia: this.updateContactoEmergencia
        };
    }
}

module.exports = ContactoEmergencia;
