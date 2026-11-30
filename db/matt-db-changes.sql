
-- new patient registration (no login needed, only adds rows)
-- inserts address + patient together, returns the new patient id
create or replace function register_patient(p jsonb, a jsonb, p_password text)
returns int
language sql security definer set search_path = public as $$
  with new_address as (
    insert into address (street_number, street_name, city, province, postal_code)
    select street_number, street_name, city, province, postal_code
    from jsonb_populate_record(null::address, a)
    returning address_id
  )
  insert into patients (first_name, middle_name, last_name, date_of_birth, gender,
                        phone_number, other_details, address_id, password)
  select r.first_name, r.middle_name, r.last_name, r.date_of_birth, r.gender,
         r.phone_number, r.other_details, new_address.address_id, p_password
  from jsonb_populate_record(null::patients, p) r, new_address
  returning patient_id;
$$;
