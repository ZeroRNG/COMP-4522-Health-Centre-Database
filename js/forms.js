// small helpers for editing / deleting, used on my info and staff tools

export const STATUSES = ['Scheduled', 'Checked In', 'Completed', 'Cancelled', 'No Show'];

// a small button that runs onClick (and disables itself while it runs)
export function actionButton(text, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'small';
  btn.textContent = text;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    await onClick();
    btn.disabled = false;
  });
  return btn;
}

// delete button for an appointment row, asks first
// remove(id) should return the rpc result ({ error })
export function deleteAppointmentButton(row, remove, afterDelete) {
  return actionButton('Delete', async () => {
    const when = new Date(row.date_time_of_appointment).toLocaleString();
    if (!confirm(`Delete the appointment with ${row.staff_name} on ${when}?`)) return;
    const { error } = await remove(row.appointment_id);
    if (error) alert('Could not delete: ' + error.message);
    else afterDelete();
  });
}

// status dropdown for an appointment row (staff)
export function statusSelect(row, update, afterUpdate) {
  const select = document.createElement('select');
  select.className = 'small';
  for (const s of STATUSES) select.add(new Option(s, s, false, s === row.appointment_status));
  select.addEventListener('change', async () => {
    select.disabled = true;
    const { error } = await update(row.appointment_id, select.value);
    select.disabled = false;
    if (error) {
      alert('Could not update: ' + error.message);
      select.value = row.appointment_status;
    } else {
      afterUpdate();
    }
  });
  return select;
}

const CONTACT_FIELDS = [
  // [name, label, required]
  ['first_name', 'First Name', true],
  ['last_name', 'Last Name', true],
  ['phone_number', 'Phone Number', false],
  ['street_number', 'Number', true],
  ['street_name', 'Street Name', true],
  ['city', 'City', true],
  ['province', 'Province', true],
  ['postal_code', 'Postal Code', true]
];

// collapsible "edit contact info" form, filled in from a patient_contact_info row
// save(c) should return the rpc result ({ error })
export function contactForm(row, save, afterSave) {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Edit contact info';
  details.appendChild(summary);

  const form = document.createElement('form');
  form.className = 'compact-form';
  const grid = document.createElement('div');
  grid.className = 'row';

  for (const [name, label, required] of CONTACT_FIELDS) {
    const field = document.createElement('div');
    field.className = 'field';
    const lab = document.createElement('label');
    lab.htmlFor = 'edit_' + name;
    lab.textContent = label;
    const input = document.createElement('input');
    input.id = 'edit_' + name;
    input.name = name;
    input.required = required;
    input.value = row[name] ?? '';
    field.append(lab, input);
    grid.appendChild(field);
  }

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Save changes';
  const message = document.createElement('p');

  form.append(grid, button, message);
  details.appendChild(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const c = {};
    for (const [name, value] of new FormData(form)) c[name] = value.trim();

    button.disabled = true;
    message.textContent = 'Saving...';
    const { error } = await save(c);
    button.disabled = false;

    if (error) message.textContent = 'Something went wrong: ' + error.message;
    else afterSave();
  });

  return details;
}
