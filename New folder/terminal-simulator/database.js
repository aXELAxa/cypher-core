// Database operations for SQLite persistence
class DatabaseManager {
    constructor() {
        this.db = null;
        this.initDatabase();
    }

    async initDatabase() {
        try {
            // Initialize SQL.js
            const SQL = await initSqlJs({
                locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.6.1/${file}`
            });

            // Try to load existing database from localStorage
            const savedDbData = localStorage.getItem('terminal-simulator-db');
            if (savedDbData) {
                const dbArray = new Uint8Array(JSON.parse(savedDbData));
                this.db = new SQL.Database(dbArray);
            } else {
                this.db = new SQL.Database();
                this.createTables();
            }
        } catch (error) {
            console.error('Failed to initialize database:', error);
            // Fallback to in-memory database
            this.db = new SQL.Database();
            this.createTables();
        }
    }

    createTables() {
        // Create files table for file system persistence
        this.db.run(`
            CREATE TABLE IF NOT EXISTS files (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                path TEXT UNIQUE,
                type TEXT,
                content TEXT,
                permissions TEXT,
                size INTEGER,
                modified TEXT
            )
        `);

        // Create history table for command history
        this.db.run(`
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                command TEXT,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create settings table for user preferences
        this.db.run(`
            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT
            )
        `);
    }

    saveDatabase() {
        try {
            const data = this.db.export();
            const buffer = data.buffer;
            const uint8Array = new Uint8Array(buffer);
            localStorage.setItem('terminal-simulator-db', JSON.stringify(Array.from(uint8Array)));
        } catch (error) {
            console.error('Failed to save database:', error);
        }
    }

    // File system operations
    saveFileSystem(fileSystem) {
        // Clear existing files
        this.db.run('DELETE FROM files');

        // Recursively save file system
        this.saveDirectory(fileSystem, '');

        this.saveDatabase();
    }

    saveDirectory(dir, currentPath) {
        for (const [name, item] of Object.entries(dir.contents || {})) {
            const fullPath = currentPath ? `${currentPath}/${name}` : name;

            if (item.type === 'directory') {
                // Save directory entry
                this.db.run(
                    'INSERT OR REPLACE INTO files (path, type, permissions, size, modified) VALUES (?, ?, ?, ?, ?)',
                    [fullPath, item.type, item.permissions, item.size, item.modified]
                );
                // Recursively save subdirectory
                this.saveDirectory(item, fullPath);
            } else {
                // Save file entry
                this.db.run(
                    'INSERT OR REPLACE INTO files (path, type, content, permissions, size, modified) VALUES (?, ?, ?, ?, ?, ?)',
                    [fullPath, item.type, item.content, item.permissions, item.size, item.modified]
                );
            }
        }
    }

    loadFileSystem() {
        const result = this.db.exec('SELECT * FROM files ORDER BY path');
        if (!result.length) return null;

        const fileSystem = { '~': { type: 'directory', contents: {} }, '/': { type: 'directory', contents: {} } };

        for (const row of result[0].values) {
            const [, path, type, content, permissions, size, modified] = row;
            const parts = path.split('/');
            let current = fileSystem;

            for (let i = 0; i < parts.length - 1; i++) {
                const part = parts[i];
                if (!current.contents[part]) {
                    current.contents[part] = { type: 'directory', contents: {} };
                }
                current = current.contents[part];
            }

            const name = parts[parts.length - 1];
            if (type === 'directory') {
                current.contents[name] = { type, contents: {}, permissions, size, modified };
            } else {
                current.contents[name] = { type, content, permissions, size, modified };
            }
        }

        return fileSystem;
    }

    // History operations
    saveCommandHistory(history) {
        this.db.run('DELETE FROM history');
        for (const command of history) {
            this.db.run('INSERT INTO history (command) VALUES (?)', [command]);
        }
        this.saveDatabase();
    }

    loadCommandHistory() {
        const result = this.db.exec('SELECT command FROM history ORDER BY id');
        if (!result.length) return [];

        return result[0].values.map(row => row[0]);
    }

    // Settings operations
    saveSetting(key, value) {
        this.db.run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value]);
        this.saveDatabase();
    }

    loadSetting(key) {
        const result = this.db.exec('SELECT value FROM settings WHERE key = ?', [key]);
        return result.length && result[0].values.length ? result[0].values[0][0] : null;
    }

    loadAllSettings() {
        const result = this.db.exec('SELECT key, value FROM settings');
        if (!result.length) return {};

        const settings = {};
        for (const row of result[0].values) {
            settings[row[0]] = row[1];
        }
        return settings;
    }
}

// Global database instance
const dbManager = new DatabaseManager();
