export class DatabaseConnectionError extends Error {
  constructor() {
    super('MongoDB connection failed. Check the database configuration and network access.');
  }
}
