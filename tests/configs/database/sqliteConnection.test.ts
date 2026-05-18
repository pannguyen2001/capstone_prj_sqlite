import sqlite3 from 'sqlite3';
import { sqliteClose, sqliteConnect } from '@/configs/database';


describe('SQLite Database Connection Tests', () => {
  let db: sqlite3.Database;
  // Connect before all tests in this file
  beforeAll(async () => {
    db = sqliteConnect();
  });

  // Close connection after all tests are done
  afterAll(async () => {
    sqliteClose(db);
  });

  it('should verify the connection is open', () => {
    expect(db).toBeDefined();

    db.get('SELECT 1', (err) => {
      expect(err).toBeNull();
    });

  });
});

// Negative case
