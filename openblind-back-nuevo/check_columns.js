const sql = require('./src/infrastructure/database/connection/dataBase.sql');
const fs = require('fs');

async function checkColumns() {
    try {
        const usersCols = await sql.query('DESCRIBE users');
        const lugaresCols = await sql.query('DESCRIBE lugares_favoritos');
        const contactosCols = await sql.query('DESCRIBE contactos_emergencia');

        const output = {
            users: usersCols,
            lugares_favoritos: lugaresCols,
            contactos_emergencia: contactosCols
        };

        fs.writeFileSync('columns_check_full.json', JSON.stringify(output, null, 2));
        console.log('Full columns check saved to columns_check_full.json');
        process.exit(0);
    } catch (err) {
        console.error('Error fetching columns:', err);
        process.exit(1);
    }
}

checkColumns();
