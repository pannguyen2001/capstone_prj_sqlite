import logger from "@utils/logger";


// ====================================================================================================================================
/**
 * Strategy pattern
*/

interface DBConnectorStrategy {
    connect(): Promise<void>;
    close(): Promise<void> ;
  }

  class MongoDBConnector implements DBConnectorStrategy {
    async connect(): Promise<void> {
      logger.info(`[${this.constructor.name}] Connected to MongoDB`);
    }
    async close(): Promise<void> {
      logger.info(`[${this.constructor.name}] Disconnected from MongoDB`);
    }
  }

  class SQLiteConnector implements DBConnectorStrategy {
    async connect(): Promise<void> {
      logger.info(`[${this.constructor.name}] Connected to SQLite`);
  }

    async close(): Promise<void> {
      logger.info(`[${this.constructor.name}] Disconnected from SQLite`);
    }
  }

  const mongodbConnector = new MongoDBConnector()
  const sqliteConnector = new SQLiteConnector()

  mongodbConnector.connect()
  sqliteConnector.connect()

  mongodbConnector.close()
  sqliteConnector.close()


// ====================================================================================================================================
/**
 * Factory pattern
*/

class DBConnectorFactory {
  protected _registry: Map<string, DBConnectorStrategy> = new Map();

  public register(type: string, connector: DBConnectorStrategy): void {
    if (this._registry.has(type)) {
      logger.warn(`Connector type '${type}' already registered`);
    };
    this._registry.set(type, connector);
  }

  createConnector(type: string): DBConnectorStrategy {
    switch (type) {
      case "mongodb":
        return new MongoDBConnector();
      case "sqlite":
        return new SQLiteConnector();
      default:
        throw new Error("Invalid connector type");
    }
  };

  public available(): MapIterator<string> {
    return this._registry.keys();
  }

}

enum DBConnectorEnum {
  MONGODB = "mongodb",
  SQLITE = "sqlite"
}

const dbConnectorFactory = new DBConnectorFactory();

dbConnectorFactory.register(DBConnectorEnum.MONGODB, mongodbConnector);
dbConnectorFactory.register(DBConnectorEnum.SQLITE, sqliteConnector);
dbConnectorFactory.register(DBConnectorEnum.SQLITE, sqliteConnector);
logger.info(dbConnectorFactory.available())

const mongodb = dbConnectorFactory.createConnector(DBConnectorEnum.MONGODB);
const sqlite = dbConnectorFactory.createConnector(DBConnectorEnum.SQLITE);

mongodb.connect();
sqlite.connect();

mongodb.close();
sqlite.close()
