export default class Recording {
  constructor(db) {
    this.db = db;
  }

  async add(filename, size) {
    const createdAt = new Date().toISOString();
    await this.db.run(
      `INSERT INTO recordings (filename, size, createdAt) VALUES (?, ?, ?)`,
      [filename, size, createdAt]
    );
  }

  async getAll() {
    return this.db.all(`SELECT * FROM recordings ORDER BY createdAt DESC`);
  }

  async getById(id) {
    return this.db.get(`SELECT * FROM recordings WHERE id = ?`, [id]);
  }
}