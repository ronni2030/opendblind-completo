const sql = require('./src/infrastructure/database/connection/dataBase.sql');
const fs = require('fs');

async function check() {
    try {
        const [u] = await sql.query('DESCRIBE users');
        const [l] = await sql.query('DESCRIBE lugares_favoritos');
        const [c] = await sql.query('DESCRIBE contactos_emergencia');

        const output = {
            users: u,
            lugares_favoritos: l,
            contactos_emergencia: c
        };

        fs.writeFileSync('final_schema.json', JSON.stringify(output, null, 2));
        console.log('Final schema saved to final_schema.json');

        // Tentativa de fix final de columnas
        try { await sql.query('ALTER TABLE contactos_emergencia ADD COLUMN stateContactoEmergencia varchar(50) DEFAULT \"activo\" AFTER prioridad'); } catch (e) { }
        try { await sql.query('ALTER TABLE lugares_favoritos ADD COLUMN idCliente int(11) AFTER id_lugar'); } catch (e) { }
        try { await sql.query('ALTER TABLE lugares_favoritos ADD COLUMN stateLugarFavorito varchar(50) DEFAULT \"activo\" AFTER icono'); } catch (e) { }

        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

check();
