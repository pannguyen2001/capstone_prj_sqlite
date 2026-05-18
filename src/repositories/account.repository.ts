import { Database } from "sqlite3";
import { Account, CreateAccountDto } from "@/types/account.type";


export default class AccountRepository {
  constructor(private db: Database) { }

  async createTable(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run(
        `CREATE TABLE IF NOT EXISTS accounts
        (
          id TEXT PRIMARY KEY UNIQUE NOT NULL,
          role_name TEXT NOT NULL,
          full_name TEXT NOT NULL,
          date_of_birth TEXT NOT NULL,
          gender TEXT NOT NULL,
          address TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          phone_number TEXT NOT NULL,
          password TEXT UNIQUE NOT NULL,
          is_deleted BOOLEAN NOT NULL,
          avatar TEXT,
          message_from_system TEXT,
          seen_message TEXT
        )`,
        (err) => err ? reject(err) : resolve()
      )
    })
  }

  async create(data: CreateAccountDto): Promise<void> {
    const keys = Object.keys(data).join(",");
    const values = Object.values(data)
      .map((v) => `"${v}"`)
      .join(",");
    await this.createTable()
    return new Promise((resolve, reject) => {
      this.db.run(
        `INSERT INTO accounts (${keys}) VALUES (${values})`,
        (err) => err ? reject(err) : resolve()
      )
    })
  }

  async findAll(): Promise<Account[]> {
    await this.createTable()
    return new Promise((resolve, reject) => {
      this.db.all(
        `SELECT * FROM accounts`,
        (err, rows) => err ? reject(err) : resolve(rows as Account[])
      )
    })
  }

  async findById(id: string): Promise<Account | undefined> {
    await this.createTable()
    return new Promise((resolve, reject) => {
      this.db.get(
        `SELECT * FROM accounts WHERE id = ?`,
        [id],
        (error, row) => error ? reject(error) : resolve(row as Account | undefined)
      )
    })
  };

  async update(id: string, data: CreateAccountDto): Promise<void> {
    const keys = Object.keys(data).join(",");
    const values = Object.values(data)
      .map((v) => `"${v}"`)
      .join(",");
    return new Promise((resolve, reject) => {
      this.db.run(
        `UPDATE accounts SET ${keys} WHERE id = ? ${values}`,
        [id],
        (err) => err ? reject(err) : resolve()
      )
    })
  };

  async delete(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run(
        `DELETE FROM accounts WHERE id = ?`,
        [id],
        (err) => err ? reject(err) : resolve()
      )
    }
    )
  };
}
