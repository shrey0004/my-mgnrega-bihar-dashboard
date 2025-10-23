const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const cron = require("node-cron");
const axios = require("axios");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use("/api/", limiter);

// Database setup
const db = new sqlite3.Database("./mgnrega_data.db");

// Initialize database
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS mgnrega_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fin_year TEXT,
    month TEXT,
    state_code TEXT,
    state_name TEXT,
    district_code TEXT,
    district_name TEXT,
    approved_labour_budget INTEGER,
    avg_wage_rate REAL,
    avg_days_employment REAL,
    differently_abled_worked INTEGER,
    material_skilled_wages REAL,
    completed_works INTEGER,
    gps_nil_exp INTEGER,
    ongoing_works INTEGER,
    persondays_central_liability INTEGER,
    sc_persondays INTEGER,
    sc_workers INTEGER,
    st_persondays INTEGER,
    st_workers INTEGER,
    total_adm_expenditure REAL,
    total_exp REAL,
    total_households_worked INTEGER,
    total_individuals_worked INTEGER,
    active_job_cards INTEGER,
    active_workers INTEGER,
    hhs_completed_100_days INTEGER,
    job_cards_issued INTEGER,
    total_workers INTEGER,
    works_takenup INTEGER,
    wages REAL,
    women_persondays INTEGER,
    category_b_works_percent INTEGER,
    agriculture_exp_percent REAL,
    nrm_exp_percent REAL,
    payments_within_15_days_percent REAL,
    remarks TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(fin_year, month, district_code)
  )`);
});

// API configuration
const API_KEY = "579b464db66ec23bdd0000010cc1581e2f6b4f014c05f3dbc3afd428";
const API_BASE_URL =
  "https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722";

// Fetch data from government API
async function fetchMGNREGAData(offset = 0, limit = 100) {
  try {
    const response = await axios.get(API_BASE_URL, {
      params: {
        "api-key": API_KEY,
        format: "json",
        "filters[state_name]": "BIHAR",
        offset,
        limit,
      },
      timeout: 30000,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching MGNREGA data:", error.message);
    return null;
  }
}

// Store data in local database
function storeDataInDB(records) {
  const stmt = db.prepare(`INSERT OR REPLACE INTO mgnrega_data (
    fin_year, month, state_code, state_name, district_code, district_name,
    approved_labour_budget, avg_wage_rate, avg_days_employment, differently_abled_worked,
    material_skilled_wages, completed_works, gps_nil_exp, ongoing_works,
    persondays_central_liability, sc_persondays, sc_workers, st_persondays, st_workers,
    total_adm_expenditure, total_exp, total_households_worked, total_individuals_worked,
    active_job_cards, active_workers, hhs_completed_100_days, job_cards_issued,
    total_workers, works_takenup, wages, women_persondays, category_b_works_percent,
    agriculture_exp_percent, nrm_exp_percent, payments_within_15_days_percent, remarks
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  records.forEach((record) => {
    stmt.run([
      record.fin_year,
      record.month,
      record.state_code,
      record.state_name,
      record.district_code,
      record.district_name,
      record.Approved_Labour_Budget,
      record.Average_Wage_rate_per_day_per_person,
      record.Average_days_of_employment_provided_per_Household,
      record.Differently_abled_persons_worked,
      record.Material_and_skilled_Wages,
      record.Number_of_Completed_Works,
      record.Number_of_GPs_with_NIL_exp,
      record.Number_of_Ongoing_Works,
      record.Persondays_of_Central_Liability_so_far,
      record.SC_persondays,
      record.SC_workers_against_active_workers,
      record.ST_persondays,
      record.ST_workers_against_active_workers,
      record.Total_Adm_Expenditure,
      record.Total_Exp,
      record.Total_Households_Worked,
      record.Total_Individuals_Worked,
      record.Total_No_of_Active_Job_Cards,
      record.Total_No_of_Active_Workers,
      record.Total_No_of_HHs_completed_100_Days_of_Wage_Employment,
      record.Total_No_of_JobCards_issued,
      record.Total_No_of_Workers,
      record.Total_No_of_Works_Takenup,
      record.Wages,
      record.Women_Persondays,
      record.percent_of_Category_B_Works,
      record.percent_of_Expenditure_on_Agriculture_Allied_Works,
      record.percent_of_NRM_Expenditure,
      record.percentage_payments_gererated_within_15_days,
      record.Remarks,
    ]);
  });
  stmt.finalize();
}

// Sync data from API
async function syncData() {
  console.log("Starting data sync...");
  let offset = 0;
  const limit = 100;
  let totalSynced = 0;

  while (true) {
    const data = await fetchMGNREGAData(offset, limit);
    if (!data || !data.records || data.records.length === 0) {
      break;
    }

    storeDataInDB(data.records);
    totalSynced += data.records.length;
    offset += limit;

    console.log(`Synced ${totalSynced} records...`);

    // Add delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log(`Data sync completed. Total records synced: ${totalSynced}`);
}

// Schedule data sync every 6 hours
cron.schedule("0 */6 * * *", syncData);

// API Routes
app.get("/api/districts", (req, res) => {
  db.all(
    `SELECT DISTINCT district_code, district_name FROM mgnrega_data ORDER BY district_name`,
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

app.get("/api/district/:districtCode", (req, res) => {
  const { districtCode } = req.params;
  const { year, month } = req.query;

  let query = `SELECT * FROM mgnrega_data WHERE district_code = ?`;
  let params = [districtCode];

  if (year) {
    query += ` AND fin_year = ?`;
    params.push(year);
  }

  if (month) {
    query += ` AND month = ?`;
    params.push(month);
  }

  query += ` ORDER BY fin_year DESC, month DESC`;

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get("/api/district/:districtCode/summary", (req, res) => {
  const { districtCode } = req.params;

  db.get(
    `SELECT 
    district_name,
    COUNT(*) as total_records,
    MAX(fin_year || '-' || month) as latest_data,
    AVG(avg_wage_rate) as avg_wage_rate,
    SUM(total_households_worked) as total_households_worked,
    SUM(total_individuals_worked) as total_individuals_worked,
    SUM(completed_works) as total_completed_works,
    SUM(ongoing_works) as total_ongoing_works,
    AVG(payments_within_15_days_percent) as avg_payment_efficiency
  FROM mgnrega_data 
  WHERE district_code = ?`,
    [districtCode],
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(row);
    }
  );
});

app.get("/api/comparison/:districtCode", (req, res) => {
  const { districtCode } = req.params;

  // Get district data and state average for comparison
  db.all(
    `
    SELECT 
      d.district_name,
      d.fin_year,
      d.month,
      d.avg_wage_rate as district_wage_rate,
      d.avg_days_employment as district_avg_days,
      d.payments_within_15_days_percent as district_payment_efficiency,
      s.avg_wage_rate as state_avg_wage_rate,
      s.avg_days_employment as state_avg_days,
      s.payments_within_15_days_percent as state_payment_efficiency
    FROM mgnrega_data d
    JOIN (
      SELECT 
        fin_year, 
        month,
        AVG(avg_wage_rate) as avg_wage_rate,
        AVG(avg_days_employment) as avg_days_employment,
        AVG(payments_within_15_days_percent) as payments_within_15_days_percent
      FROM mgnrega_data 
      WHERE state_name = 'BIHAR'
      GROUP BY fin_year, month
    ) s ON d.fin_year = s.fin_year AND d.month = s.month
    WHERE d.district_code = ?
    ORDER BY d.fin_year DESC, d.month DESC
    LIMIT 12
  `,
    [districtCode],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// Serve static files from React build
app.use(express.static(path.join(__dirname, "client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

// Initial data sync on server start (only in development)
if (process.env.NODE_ENV !== 'production') {
  syncData();
}

// For Vercel deployment
if (process.env.NODE_ENV === 'production') {
  // Serve static files from React build
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export for Vercel
module.exports = app;
