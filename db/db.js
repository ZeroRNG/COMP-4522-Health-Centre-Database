import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// automation for new-patients
export async function addPatient(patient, address) {
  // 1. Insert the address and get its generated id back
  const { data: newAddress, error: addressError } = await supabase
    .from('address')
    .insert([address])
    .select('address_id')
    .single();

  if (addressError) return { data: null, error: addressError };

  // 2. Insert the patient, linked to that address
  const { data, error } = await supabase
    .from('patients')
    .insert([{ ...patient, address_id: newAddress.address_id }]);

  return { data, error };
}

// automation for book
// patient has to be logged in, db checks the login
export async function getDoctors(user) {
  return await supabase.rpc('patient_list_doctors', {
    p_id: user.id, p_password: user.password
  });
}

export async function addAppointment(user, appointment) {
  return await supabase.rpc('book_appointment', {
    p_id: user.id,
    p_password: user.password,
    p_staff_id: appointment.staff_id,
    p_date_time: appointment.date_time_of_appointment,
    p_duration: appointment.duration_minutes,
    p_details: appointment.other_details
  });
}

// automation for login
// patients use their id (12), staff use their code (pemv12)
export async function logIn(id, password) {
  id = id.trim().toLowerCase();
  let role, result;

  if (/^pemv\d+$/.test(id)) {
    role = 'staff';
    result = await supabase.rpc('staff_login_name', { p_code: id, p_password: password });
  } else if (/^\d+$/.test(id)) {
    role = 'patient';
    id = Number(id);
    result = await supabase.rpc('patient_login_name', { p_id: id, p_password: password });
  } else {
    return { error: { message: 'Enter your patient ID number, or your staff code (pemv...).' } };
  }

  if (result.error) return { error: result.error };
  // name comes back if the login is right, null if not
  if (!result.data) return { error: { message: 'Wrong ID or password.' } };
  const name = result.data;

  // save login for this tab, other pages pass it to the db functions
  sessionStorage.setItem('user', JSON.stringify({ role, id, name, password }));
  return { error: null };
}

// returns { role, id, name, password } or null if not logged in
export function getUser() {
  return JSON.parse(sessionStorage.getItem('user'));
}

export function logOut() {
  sessionStorage.removeItem('user');
}
