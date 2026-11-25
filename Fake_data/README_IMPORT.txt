HEALTH CENTER DEMO DATA — 700 RECORDS (100 PER TABLE)

Included: address.csv, staff.csv, ref_medication_types.csv, patients.csv, medications.csv, appointments.csv, patients_medication.csv

SUPABASE TABLE EDITOR IMPORT ORDER:
1. address.csv
2. staff.csv
3. ref_medication_types.csv
4. patients.csv
5. medications.csv
6. appointments.csv
7. patients_medication.csv

IMPORTANT: CSVs omit numeric identity primary keys to allow GENERATED ALWAYS IDs to be assigned. This works ONLY if all seven tables start empty with their identity sequences at 1 and rows import in their original CSV order. Verify generated IDs after each import. If your Supabase importer reorders rows or IDs do not start at 1, use the included SQL seed instead (explicit IDs), not the CSVs. The JSON includes explicit IDs and is the canonical source of relationships.

Every medication has a matching medication type. Every patient references an address. Every appointment references a doctor and a patient. Every medication administration references an existing patient, medication and nurse; its patient has a completed appointment before the administration timestamp.

For CSV Table Editor import, ensure your actual schema names match exactly. Existing records can cause clashes or wrong references. All times are fictional local timestamps.
