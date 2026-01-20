const sql = require('./src/infrastructure/database/connection/dataBase.sql');
const fs = require('fs');

async function check() {
    try {
        const u = await sql.query('DESCRIBE users');
        const l = await sql.query('DESCRIBE lugares_favoritos');
        const c = await sql.query('DESCRIBE contactos_emergencia');

        const output = {
            users: u.map(row => row.Field),
            lugares_favoritos: l.map(row => row.Field),
            contactos_emergencia: c.map(row => row.Field)
        };

        fs.writeFileSync('final_column_list.json', JSON.stringify(output, null, 2));
        console.log('Final column list saved to final_column_list.json');
        process.exit(0);
    } catch (e) {
        console.error('Error fetching columns:', e);
        process.exit(1);
    }
}

check();
