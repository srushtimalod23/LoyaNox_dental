import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { config } from "./config.js";

fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });

export const db = new DatabaseSync(config.dbPath);

db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    price TEXT NOT NULL,
    duration TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS team (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    bio TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    date TEXT NOT NULL,
    treatment TEXT NOT NULL,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'pending'
      CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL,
    subject TEXT NOT NULL DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new'
      CHECK (status IN ('new', 'in_progress', 'resolved')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    subscribed_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token_hash TEXT PRIMARY KEY,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    expires_at INTEGER NOT NULL
  );
`);

function seedInitialData() {
  const serviceCount = db.prepare("SELECT COUNT(*) AS count FROM services").get().count;
  if (serviceCount === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (slug, title, category, description, price, duration, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const seedServices = [
      [
        "dental-hygiene",
        "Dental Hygiene",
        "Preventive",
        "Routine cleanings, gentle scaling, and periodontal assessments to keep your gums healthy and your smile bright.",
        "From $99",
        "45 min",
        1,
      ],
      [
        "composite-fillings",
        "Composite Fillings",
        "Restorative",
        "Tooth-colored resin restorations that repair decay or damage while blending seamlessly with natural enamel.",
        "From $150",
        "45 min",
        2,
      ],
      [
        "dental-crowns",
        "Dental Crowns",
        "Restorative",
        "Custom porcelain and zirconia crowns that strengthen, protect, and restore damaged teeth with lasting precision.",
        "From $800",
        "2 visits",
        3,
      ],
      [
        "dental-bridges",
        "Dental Bridges",
        "Restorative",
        "Hand-crafted fixed bridges that fill gaps left by missing teeth, restoring comfortable chewing and natural alignment.",
        "From $1200",
        "2 visits",
        4,
      ],
      [
        "braces",
        "Braces & Aligners",
        "Orthodontics",
        "Traditional braces, ceramic brackets, and Invisalign clear aligners tailored for children, teens, and adults.",
        "From $3500",
        "12-18 mo",
        5,
      ],
      [
        "teeth-whitening",
        "Teeth Whitening",
        "Cosmetic",
        "Clinically supervised in-office whitening treatments designed to lift deep stains safely in a single visit.",
        "From $299",
        "60 min",
        6,
      ],
    ];

    for (const row of seedServices) {
      insertService.run(...row);
    }
  }

  const teamCount = db.prepare("SELECT COUNT(*) AS count FROM team").get().count;
  if (teamCount === 0) {
    const insertTeam = db.prepare(`
      INSERT INTO team (slug, name, role, bio, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `);

    const seedTeam = [
      [
        "dr-robert-chen",
        "Dr. Robert Chen",
        "Principal Dentist",
        "Over 15 years of experience in cosmetic and restorative dentistry with a patient-first philosophy.",
        1,
      ],
      [
        "dr-sarah-miller",
        "Dr. Sarah Miller",
        "Orthodontist",
        "Specialist in Invisalign clear aligners, ceramic braces, and modern bite correction for all ages.",
        2,
      ],
      [
        "dr-james-wilson",
        "Dr. James Wilson",
        "Cosmetic Specialist",
        "Dedicated to smile makeovers, porcelain restorations, and natural aesthetic transformations.",
        3,
      ],
      [
        "emma-thompson",
        "Emma Thompson",
        "Lead Hygienist",
        "Over a decade of gentle preventive care, periodontal therapy, and patient oral health education.",
        4,
      ],
    ];

    for (const row of seedTeam) {
      insertTeam.run(...row);
    }
  }
}

seedInitialData();
