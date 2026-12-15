// Checks the body of POST /api/internships.
const FIELDS = ['backend', 'frontend', 'mobile', 'data', 'design', 'qa', 'devops'];

const isText = (value) => typeof value === 'string' && value.trim() !== '';

function checkDeadline(value) {
  const message = 'deadline must be a real date in the format YYYY-MM-DD';
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return message;

  // JavaScript turns 2027-02-30 into 2027-03-02, so compare the result with the input.
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return message;

  // 'en-CA' formats the local date as YYYY-MM-DD, and such strings compare correctly.
  const today = new Date().toLocaleDateString('en-CA');
  if (value < today) return 'deadline must not be in the past';
  if (!value.startsWith('2027-')) return 'deadline must be in 2027';
  return null;
}

function findError(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return 'Request body must be a JSON object';
  }
  for (const key of ['title', 'company', 'city']) {
    if (!isText(body[key])) return `${key} must be a non-empty string`;
  }
  if (!FIELDS.includes(body.field)) {
    return `field must be one of: ${FIELDS.join(', ')}`;
  }
  // No type conversion: the string "5000" is not a number.
  if (!Number.isSafeInteger(body.salary) || body.salary < 0) {
    return 'salary must be an integer, 0 or greater';
  }
  if (typeof body.remote !== 'boolean') {
    return 'remote must be true or false';
  }
  const deadlineError = checkDeadline(body.deadline);
  if (deadlineError) return deadlineError;

  if (!Array.isArray(body.skills) || body.skills.length === 0 || !body.skills.every(isText)) {
    return 'skills must be a non-empty array of non-empty strings';
  }
  return null;
}

// Returns { error } for a bad body, or { data } with a clean object.
export function validateInternship(body) {
  const error = findError(body);
  if (error) return { error };

  // Copy field by field, so a client "id" or unknown keys are never saved.
  const data = {
    title: body.title.trim(),
    company: body.company.trim(),
    city: body.city.trim(),
    field: body.field,
    salary: body.salary,
    remote: body.remote,
    deadline: body.deadline,
    skills: body.skills.map((skill) => skill.trim()),
  };
  return { data };
}
