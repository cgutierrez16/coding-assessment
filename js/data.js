/**
 * data.js — Vehicle catalog dataset
 *
 * Source: Partify_Inc_Web_Developer_Coding_Exam_06_04_2026.csv
 *
 * To expand the catalog, add new row objects to the rawData array below.
 * The rest of the application reads from this file automatically — no other
 * changes are needed.
 *
 * Each row must have: { year, make, model, type }
 */

const rawData = [
  // ── RAM 1500 ──────────────────────────────────────────────────────────────
  { year: "2011", make: "RAM", model: "1500", type: "Front Bumper" },
  { year: "2012", make: "RAM", model: "1500", type: "Front Bumper" },
  { year: "2013", make: "RAM", model: "1500", type: "Front Bumper" },
  { year: "2014", make: "RAM", model: "1500", type: "Front Bumper" },
  { year: "2015", make: "RAM", model: "1500", type: "Front Bumper" },
  { year: "2011", make: "RAM", model: "1500", type: "Rear Bumper" },
  { year: "2012", make: "RAM", model: "1500", type: "Rear Bumper" },
  { year: "2013", make: "RAM", model: "1500", type: "Rear Bumper" },
  { year: "2014", make: "RAM", model: "1500", type: "Rear Bumper" },
  { year: "2015", make: "RAM", model: "1500", type: "Rear Bumper" },

  // ── RAM 2500 ──────────────────────────────────────────────────────────────
  { year: "2012", make: "RAM", model: "2500", type: "Tailgate" },
  { year: "2013", make: "RAM", model: "2500", type: "Tailgate" },
  { year: "2014", make: "RAM", model: "2500", type: "Tailgate" },
  { year: "2015", make: "RAM", model: "2500", type: "Tailgate" },
  { year: "2016", make: "RAM", model: "2500", type: "Tailgate" },

  // ── Toyota Camry ──────────────────────────────────────────────────────────
  { year: "2013", make: "Toyota", model: "Camry", type: "Front Bumper" },
  { year: "2014", make: "Toyota", model: "Camry", type: "Front Bumper" },
  { year: "2015", make: "Toyota", model: "Camry", type: "Front Bumper" },
  { year: "2016", make: "Toyota", model: "Camry", type: "Front Bumper" },

  // ── Toyota Corolla ────────────────────────────────────────────────────────
  { year: "2017", make: "Toyota", model: "Corolla", type: "Front Bumper" },
  { year: "2013", make: "Toyota", model: "Corolla", type: "Passenger Side Fender" },
  { year: "2014", make: "Toyota", model: "Corolla", type: "Passenger Side Fender" },
  { year: "2015", make: "Toyota", model: "Corolla", type: "Passenger Side Fender" },
  { year: "2016", make: "Toyota", model: "Corolla", type: "Passenger Side Fender" },
  { year: "2017", make: "Toyota", model: "Corolla", type: "Passenger Side Fender" },
];

/**
 * Builds a nested lookup object from rawData:
 *   catalog[year][make][model] = Set of product types
 *
 * Used by app.js to drive the cascading dropdowns.
 */
const catalog = {};

for (const row of rawData) {
  catalog[row.year]                    ??= {};
  catalog[row.year][row.make]          ??= {};
  catalog[row.year][row.make][row.model] ??= new Set();
  catalog[row.year][row.make][row.model].add(row.type);
}
