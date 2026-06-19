import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Initialize Database connection
let dbType = process.env.DB_TYPE || 'sqlite';
let sqliteDb;
let mysqlPool;

async function initDb() {
  if (dbType === 'mysql') {
    try {
      mysqlPool = mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'password',
        database: process.env.DB_NAME || 'psgcas_db',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });
      // Test connection
      const connection = await mysqlPool.getConnection();
      console.log('MySQL Database Connected Successfully!');
      connection.release();
      await createMysqlTables();
    } catch (err) {
      console.error('MySQL connection failed. Falling back to SQLite...', err.message);
      dbType = 'sqlite';
      await initSqlite();
    }
  } else {
    await initSqlite();
  }
}

async function initSqlite() {
  const dbFile = path.join(__dirname, 'database.sqlite');
  sqliteDb = new sqlite3.Database(dbFile, (err) => {
    if (err) {
      console.error('Error opening SQLite database:', err.message);
    } else {
      console.log('SQLite Database Connected Successfully at:', dbFile);
      createSqliteTables();
    }
  });
}

// Create Tables (SQLite)
function createSqliteTables() {
  sqliteDb.serialize(() => {
    // 1. Admissions Table
    sqliteDb.run(`CREATE TABLE IF NOT EXISTS admissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      course_type TEXT NOT NULL,
      course TEXT NOT NULL,
      hsc_percentage REAL NOT NULL,
      status TEXT DEFAULT 'Pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 2. Event Registrations Table
    sqliteDb.run(`CREATE TABLE IF NOT EXISTS event_registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      department TEXT NOT NULL,
      college TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 3. Contact Queries Table
    sqliteDb.run(`CREATE TABLE IF NOT EXISTS contact_queries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 4. Placements Table (Summary statistics)
    sqliteDb.run(`CREATE TABLE IF NOT EXISTS placement_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      year TEXT NOT NULL,
      offers_count INTEGER NOT NULL,
      highest_package REAL NOT NULL,
      avg_package REAL NOT NULL,
      placement_percentage REAL NOT NULL
    )`);

    // 5. Events Table
    sqliteDb.run(`CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      venue TEXT NOT NULL,
      description TEXT NOT NULL,
      coordinator TEXT NOT NULL,
      registration_fee INTEGER DEFAULT 0,
      total_seats INTEGER DEFAULT 100,
      registered_count INTEGER DEFAULT 0
    )`);

    seedData();
  });
}

// Create Tables (MySQL)
async function createMysqlTables() {
  const conn = await mysqlPool.getConnection();
  try {
    await conn.query(`CREATE TABLE IF NOT EXISTS admissions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      course_type VARCHAR(50) NOT NULL,
      course VARCHAR(100) NOT NULL,
      hsc_percentage FLOAT NOT NULL,
      status VARCHAR(50) DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    await conn.query(`CREATE TABLE IF NOT EXISTS event_registrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      event_id INT NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      department VARCHAR(100) NOT NULL,
      college VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    await conn.query(`CREATE TABLE IF NOT EXISTS contact_queries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      subject VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    await conn.query(`CREATE TABLE IF NOT EXISTS placement_stats (
      id INT AUTO_INCREMENT PRIMARY KEY,
      year VARCHAR(10) NOT NULL,
      offers_count INT NOT NULL,
      highest_package FLOAT NOT NULL,
      avg_package FLOAT NOT NULL,
      placement_percentage FLOAT NOT NULL
    )`);

    await conn.query(`CREATE TABLE IF NOT EXISTS events (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      date VARCHAR(50) NOT NULL,
      time VARCHAR(50) NOT NULL,
      venue VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      coordinator VARCHAR(255) NOT NULL,
      registration_fee INT DEFAULT 0,
      total_seats INT DEFAULT 100,
      registered_count INT DEFAULT 0
    )`);

    // Check if seeded
    const [rows] = await conn.query('SELECT COUNT(*) as count FROM placement_stats');
    if (rows[0].count === 0) {
      await seedMysqlData(conn);
    }
  } finally {
    conn.release();
  }
}

// Seed Initial Data (SQLite)
function seedData() {
  sqliteDb.get("SELECT COUNT(*) as count FROM placement_stats", (err, row) => {
    if (row && row.count === 0) {
      // Seed placements
      sqliteDb.run(`INSERT INTO placement_stats (year, offers_count, highest_package, avg_package, placement_percentage) VALUES 
        ('2024-25', 1842, 18.5, 6.2, 97.4),
        ('2023-24', 1650, 16.0, 5.8, 96.2),
        ('2022-23', 1520, 14.8, 5.5, 95.8)`);

      // Seed events
      sqliteDb.run(`INSERT INTO events (title, category, date, time, venue, description, coordinator, registration_fee, total_seats, registered_count) VALUES 
        ('CASCALL 2026', 'Cultural', '2026-08-14', '09:00 AM - 05:00 PM', 'GRD Auditorium', 'The mega annual inter-collegiate cultural extravaganza celebrating arts, music, dance and theater.', 'Dr. S. Radhakrishnan (Fine Arts Convener)', 150, 500, 240),
        ('PSG Cyber Fest 26', 'Technical', '2026-07-22', '09:30 AM - 04:30 PM', 'Computer Science Seminar Hall', 'A premium national level coding, debugging, and web designing symposium hosted by Department of Computer Science.', 'Dr. K. Arumugam', 100, 250, 85),
        ('Innovation & Startup Meet', 'Workshop', '2026-07-10', '10:00 AM - 03:00 PM', 'GRD Incubator Cell', 'A masterclass workshop on pitching startups, secure funding, and understanding IP rights/patents.', 'Dr. M. Vidya', 0, 100, 42),
        ('International Bio-Symposium', 'Symposium', '2026-09-05', '09:00 AM - 04:00 PM', 'Library Conference Hall', 'Recent research trends in biotechnology and molecular science with speakers from MIT and IITs.', 'Dr. J. Preethi', 200, 150, 60)`);
      
      console.log('SQLite Database Seeded successfully!');
    }
  });
}

// Seed Initial Data (MySQL)
async function seedMysqlData(conn) {
  await conn.query(`INSERT INTO placement_stats (year, offers_count, highest_package, avg_package, placement_percentage) VALUES 
    ('2024-25', 1842, 18.5, 6.2, 97.4),
    ('2023-24', 1650, 16.0, 5.8, 96.2),
    ('2022-23', 1520, 14.8, 5.5, 95.8)`);

  await conn.query(`INSERT INTO events (title, category, date, time, venue, description, coordinator, registration_fee, total_seats, registered_count) VALUES 
    ('CASCALL 2026', 'Cultural', '2026-08-14', '09:00 AM - 05:00 PM', 'GRD Auditorium', 'The mega annual inter-collegiate cultural extravaganza celebrating arts, music, dance and theater.', 'Dr. S. Radhakrishnan (Fine Arts Convener)', 150, 500, 240),
    ('PSG Cyber Fest 26', 'Technical', '2026-07-22', '09:30 AM - 04:30 PM', 'Computer Science Seminar Hall', 'A premium national level coding, debugging, and web designing symposium hosted by Department of Computer Science.', 'Dr. K. Arumugam', 100, 250, 85),
    ('Innovation & Startup Meet', 'Workshop', '2026-07-10', '10:00 AM - 03:00 PM', 'GRD Incubator Cell', 'A masterclass workshop on pitching startups, secure funding, and understanding IP rights/patents.', 'Dr. M. Vidya', 0, 100, 42),
    ('International Bio-Symposium', 'Symposium', '2026-09-05', '09:00 AM - 04:00 PM', 'Library Conference Hall', 'Recent research trends in biotechnology and molecular science with speakers from MIT and IITs.', 'Dr. J. Preethi', 200, 150, 60)`);

  console.log('MySQL Database Seeded successfully!');
}

initDb();

// --- API ROUTES ---

// 1. Placements statistics
app.get('/api/placements', async (req, res) => {
  try {
    if (dbType === 'mysql') {
      const [rows] = await mysqlPool.query('SELECT * FROM placement_stats ORDER BY year DESC');
      res.json({ success: true, data: rows });
    } else {
      sqliteDb.all('SELECT * FROM placement_stats ORDER BY year DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, data: rows });
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. Events Listing
app.get('/api/events', async (req, res) => {
  try {
    if (dbType === 'mysql') {
      const [rows] = await mysqlPool.query('SELECT * FROM events ORDER BY date ASC');
      res.json({ success: true, data: rows });
    } else {
      sqliteDb.all('SELECT * FROM events ORDER BY date ASC', [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, data: rows });
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3. Register for Event
app.post('/api/events/register', async (req, res) => {
  const { event_id, name, email, phone, department, college } = req.body;
  if (!event_id || !name || !email || !phone || !department || !college) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    if (dbType === 'mysql') {
      // Check if event is full
      const [events] = await mysqlPool.query('SELECT registered_count, total_seats FROM events WHERE id = ?', [event_id]);
      if (events.length === 0) {
        return res.status(404).json({ success: false, message: 'Event not found.' });
      }
      if (events[0].registered_count >= events[0].total_seats) {
        return res.status(400).json({ success: false, message: 'This event is fully booked.' });
      }

      await mysqlPool.query(
        'INSERT INTO event_registrations (event_id, name, email, phone, department, college) VALUES (?, ?, ?, ?, ?, ?)',
        [event_id, name, email, phone, department, college]
      );
      await mysqlPool.query('UPDATE events SET registered_count = registered_count + 1 WHERE id = ?', [event_id]);
      
      res.json({ success: true, message: 'Successfully registered for the event!' });
    } else {
      sqliteDb.get('SELECT registered_count, total_seats FROM events WHERE id = ?', [event_id], (err, eventRow) => {
        if (err || !eventRow) {
          return res.status(404).json({ success: false, message: 'Event not found.' });
        }
        if (eventRow.registered_count >= eventRow.total_seats) {
          return res.status(400).json({ success: false, message: 'This event is fully booked.' });
        }

        sqliteDb.run(
          `INSERT INTO event_registrations (event_id, name, email, phone, department, college) VALUES (?, ?, ?, ?, ?, ?)`,
          [event_id, name, email, phone, department, college],
          function(err) {
            if (err) return res.status(500).json({ success: false, message: err.message });
            
            sqliteDb.run('UPDATE events SET registered_count = registered_count + 1 WHERE id = ?', [event_id], (err) => {
              if (err) return res.status(500).json({ success: false, message: err.message });
              res.json({ success: true, message: 'Successfully registered for the event!' });
            });
          }
        );
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 4. Submit Online Admission Application
app.post('/api/admissions', async (req, res) => {
  const { name, email, phone, course_type, course, hsc_percentage } = req.body;
  if (!name || !email || !phone || !course_type || !course || !hsc_percentage) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    if (dbType === 'mysql') {
      await mysqlPool.query(
        'INSERT INTO admissions (name, email, phone, course_type, course, hsc_percentage) VALUES (?, ?, ?, ?, ?, ?)',
        [name, email, phone, course_type, course, parseFloat(hsc_percentage)]
      );
      res.json({ success: true, message: 'Your application has been submitted successfully! Application ID: PSGCAS-' + Math.floor(100000 + Math.random() * 900000) });
    } else {
      sqliteDb.run(
        `INSERT INTO admissions (name, email, phone, course_type, course, hsc_percentage) VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, phone, course_type, course, parseFloat(hsc_percentage)],
        function(err) {
          if (err) return res.status(500).json({ success: false, message: err.message });
          res.json({ success: true, message: 'Your application has been submitted successfully! Application ID: PSGCAS-' + Math.floor(100000 + Math.random() * 900000) });
        }
      );
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 5. Submit Contact Queries
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    if (dbType === 'mysql') {
      await mysqlPool.query(
        'INSERT INTO contact_queries (name, email, subject, message) VALUES (?, ?, ?, ?)',
        [name, email, subject, message]
      );
      res.json({ success: true, message: 'Thank you! Your query has been logged. We will get back to you shortly.' });
    } else {
      sqliteDb.run(
        `INSERT INTO contact_queries (name, email, subject, message) VALUES (?, ?, ?, ?)`,
        [name, email, subject, message],
        function(err) {
          if (err) return res.status(500).json({ success: false, message: err.message });
          res.json({ success: true, message: 'Thank you! Your query has been logged. We will get back to you shortly.' });
        }
      );
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 6. Intelligent AI Chatbot Endpoint
app.post('/api/chatbot', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }

  const query = message.toLowerCase();
  let response = '';

  // Simple keyword matching rules
  if (query.includes('admission') || query.includes('apply') || query.includes('apply online') || query.includes('application form')) {
    response = 'Admissions at PSGCAS are open! You can apply online through our **Admissions Portal** under the UG/PG Program filters. The basic eligibility is 75%+ in HSC for core streams. You can complete the application form and pay the fees online.';
  } else if (query.includes('placement') || query.includes('salary') || query.includes('package') || query.includes('recruit') || query.includes('jobs')) {
    response = 'PSGCAS has an exceptional placements track record! For 2024-25, we had **1,842 offers** with a **97.4% placement rate**. The **highest package was 18.5 LPA**, and the **average package was 6.2 LPA**. Key recruiters include Goldman Sachs, Deloitte, Google, McKinsey, CTS, and TCS.';
  } else if (query.includes('hostel') || query.includes('stay') || query.includes('dorm') || query.includes('accommodation')) {
    response = 'Yes, PSGCAS offers comprehensive hostel facilities on campus. There are **5 blocks for boys** and **4 blocks for girls**. Amenities include high-speed Wi-Fi, spacious study halls, solar water heaters, modern gyms, and multi-cuisine dining options with strict safety protocols.';
  } else if (query.includes('courses') || query.includes('programs') || query.includes('departments') || query.includes('undergraduate') || query.includes('postgraduate') || query.includes('ug') || query.includes('pg')) {
    response = 'PSGCAS offers over **40 UG Programmes** (including B.Sc Computer Science, B.Com Professional Accounting, B.A. English literature, and B.Voc) and **30 PG Programmes** (such as M.Sc Biotechnology, M.Com, M.A. Journalism). Check out our **Academics** page to explore courses, eligibility, and faculty profiles.';
  } else if (query.includes('library') || query.includes('books') || query.includes('journals')) {
    response = 'The PSGCAS Central Library is a futuristic research hub. It houses over **200,000 volumes**, subscribes to 150+ national/international journals, and provides digital credentials for e-resources (IEEE, Springer, ScienceDirect). It features biometric gates and RFID self-checkout counters.';
  } else if (query.includes('research') || query.includes('patent') || query.includes('startup') || query.includes('innovation') || query.includes('grd')) {
    response = 'Innovation is in our DNA! We have the **GRD Startup Incubator Cell**, holding over **15+ patents** filed by students/faculty and **250+ research publications** annually. We provide state-of-the-art research labs, seed funding, and corporate mentoring.';
  } else if (query.includes('clubs') || query.includes('sports') || query.includes('activities') || query.includes('cultural')) {
    response = 'Campus life is vibrant! We have **25+ student-run clubs** (including Rotaract, Youth Red Cross, Drama Club, Eco Club), premium sports facilities (an Olympic-size running track, indoor basketball court, synthetic tennis courts), and host **CASCALL**, Coimbatore\'s premier cultural festival.';
  } else if (query.includes('fee') || query.includes('cost') || query.includes('scholarship')) {
    response = 'Fees vary by course. Aided programs range from INR 10,000 - 25,000 per year, and self-financed programs range from INR 40,000 - 90,000 per year. We offer merit-based, sports, and community-based scholarships. Use the Fee Calculator on the **Admissions** page for details!';
  } else if (query.includes('contact') || query.includes('phone') || query.includes('email') || query.includes('address') || query.includes('location')) {
    response = 'PSG College of Arts and Science is located in Civil Aerodrome Post, Coimbatore, Tamil Nadu - 641014. You can reach the admissions desk at **+91 422 4303300** or email us at **principal@psgcas.ac.in**. Head over to our **Contact** page for an interactive directory!';
  } else if (query.includes('history') || query.includes('founder') || query.includes('started') || query.includes('ranking') || query.includes('nirf') || query.includes('naac')) {
    response = 'Founded in **1947** by the PSG & Sons Charities, PSGCAS is one of the premier colleges in India. It is autonomous, affiliated to Bharathiar University, accredited with an **A++ Grade by NAAC**, and consistently ranked in the top 20 colleges nationally in NIRF.';
  } else {
    response = 'Welcome to the PSGCAS AI Assistant! I can help you with questions about admissions, courses, placements, campus life, hostels, research, fees, and campus events. What would you like to know?';
  }

  res.json({ success: true, reply: response });
});

// Start Server
app.listen(PORT, () => {
  console.log(`PSGCAS server is running on http://localhost:${PORT}`);
});
