import { MongoClient } from "./deps.ts";

export class Database {
  public client: MongoClient;

  constructor(public dbName: string, public url: string) {
    this.dbName = dbName;
    this.url = url;
    this.client = {} as MongoClient;
  }

  async connect() {
    console.log(`MongoDB Server : ${this.url} connecting...`)
    const client: MongoClient = new MongoClient();
    await client.connect(this.url);
    this.client = client;
    console.log('Database connected!');
  }

  get getDatabase() {
    return this.client.database(this.dbName);
  }

  closeConnection() {
      this.client.close();
  }
}
