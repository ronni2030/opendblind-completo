const sql = require('./src/infrastructure/database/connection/dataBase.sql');
const fs = require('fs');

async function check() {
    try {
        const d = await sql.query('DESCRIBE detallerols');
        const r = await sql.query('DESCRIBE roles');

        const output = {
            detallerols: d.map(row => row.Field),
            roles: r.map(row => row.Field)
        };

        fs.writeFileSync('roles_schema.json', JSON.stringify(output, null, 2));
        console.log('Roles schema saved to roles_schema.json');
        process.exit(0);
    } catch (e) {
        console.error('Error fetching roles schema:', e);
        process.exit(1);
    }
}

check();
