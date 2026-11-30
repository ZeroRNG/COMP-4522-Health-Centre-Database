-- Shows all appointment information
CREATE VIEW upcoming_appointments AS
SELECT
    a.appointment_id,
    p.patient_id,
    p.first_name || ' ' || p.last_name AS patient_name,
    s.first_name || ' ' || s.last_name AS staff_name,
    s.staff_role,
    a.date_time_of_appointment,
    a.duration_minutes,
    a.appointment_status
FROM appointments a
JOIN patients p
    ON a.patient_id = p.patient_id
JOIN staff s
    ON a.staff_id = s.staff_id;

-- Shows all medications given to a patient
CREATE VIEW patient_medication_history AS
SELECT
    pm.patient_medication_id,
    p.patient_id,
    p.first_name || ' ' || p.last_name AS patient_name,
    m.medication_name,
    pm.dosage,
    pm.dosage_unit,
    pm.date_time_administered,
    pm.comments

FROM patients_medication pm
JOIN patients p
    ON pm.patient_id = p.patient_id
JOIN medications m
    ON pm.medication_id = m.medication_id;

-- Track medication administered by staff memebers
CREATE VIEW staff_medication_records AS
SELECT
    pm.patient_medication_id,
    s.staff_id,
    s.first_name || ' ' || s.last_name AS staff_name,
    m.medication_name,
    p.first_name || ' ' || p.last_name AS patient_name,
    pm.date_time_administered

FROM patients_medication pm
JOIN staff s
    ON pm.staff_id = s.staff_id
JOIN patients p
    ON pm.patient_id = p.patient_id
JOIN medications m
    ON pm.medication_id = m.medication_id;

-- View patient contact information
CREATE VIEW patient_contact_info AS
SELECT
    p.patient_id,
    p.first_name,
    p.last_name,
    p.phone_number,
    a.street_number,
    a.street_name,
    a.city,
    a.province,
    a.postal_code

FROM patients p
JOIN address a
    ON p.address_id = a.address_id;

-- All medication details
CREATE VIEW medication_details AS
SELECT
    m.medication_id,
    m.medication_name,
    m.medication_unit_cost,
    r.medication_type_name,
    r.medication_type_description

FROM medications m
JOIN ref_medication_types r
    ON m.medication_type_code = r.medication_type_code;