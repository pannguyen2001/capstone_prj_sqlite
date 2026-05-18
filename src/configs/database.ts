import sqlite3 from 'sqlite3';
import { SQLITE_DB } from '@/configs'
import logger from '@/utils/logger';


// export function sqliteConnect(): sqlite3.Database {
//     if (!SQLITE_DB) {
//         logger.error(`[${sqliteConnect.name}] SQLITE_DB is not defined`);
//         process.exit(1);
//     };

//     const dbPath = SQLITE_DB || ':memory:';

//     // Use .verbose() for easier debugging/stack traces
//     const sqlite = sqlite3.verbose();

//     const db = new sqlite.Database(dbPath, (err) => {
//         if (err) {
//             logger.error(`[${sqliteConnect.name}] Connection error:`, err);
//             process.exit(1);
//         }
//     });
//     logger.info(`[${sqliteConnect.name}] Database connected.`);
//     return db;

// }


// export function sqliteClose(db: sqlite3.Database): void {
//     db.close((err) => {
//         if (err) {
//             logger.error(`[${sqliteClose.name}] Close error:`, err);
//         }
//     });
//     logger.info(`[${sqliteClose.name}] Database closed.`);
// }

// export const db = sqliteConnect()



// pure logic — no try/catch, no validation noise
function sqliteConnect(): sqlite3.Database {
    const sqlite = sqlite3.verbose();
    const db = new sqlite.Database(SQLITE_DB!, (err) => {
        if (err) throw err; // loggerWrapper catches this
        else {
            logger.info(`[${sqliteConnect.name}] Database connected:`, SQLITE_DB);
        }
    });
    return db;
}

function sqliteClose(db: sqlite3.Database): void {
    db.close((err) => {
        if (err) throw err;
        else {
            logger.info(`[${sqliteClose.name}] Database closed.`);
        }
    });
}

const db = sqliteConnect();
export {
    db,
    sqliteConnect,
    sqliteClose
}