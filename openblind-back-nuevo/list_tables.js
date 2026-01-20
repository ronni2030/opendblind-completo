const sql = require('./src/infrastructure/database/connection/dataBase.sql');
const fs = require('fs');

async function getTables() {
    try {
        const results = await sql.query('SHOW TABLES');
        // console.log('Raw results:', results);
        const tables = results.map(row => Object.values(row)[0]);
        fs.writeFileSync('tables_list.txt', tables.join('\n'));
        console.log('Tables list saved to tables_list.txt');
        process.exit(0);
    } catch (err) {
        console.error('Error fetching tables:', err);
        process.exit(1);
    }
}

getTables();
