const list = document.querySelector('#list');
const listStatus = document.querySelector('#list-status');
const filter = document.querySelector('#filter');
const form = document.querySelector('#form');
const formMessage = document.querySelector('#form-message');

// textContent shows data as plain text, so "<script>" in a title cannot run.
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function createCard(item) {
  const card = document.createElement('li');
  const place = item.remote ? `${item.city} · remote` : item.city;
  card.append(
    element('h3', item.title),
    element('p', `${item.company}, ${place}`),
    element('p', `${item.salary.toLocaleString('en-US')} KZT per month`),
    element('p', `Field: ${item.field}`),
    element('p', `Apply before ${item.deadline}`),
    element('p', `Skills: ${item.skills.join(', ')}`),
  );
  return card;
}

async function loadList() {
  const query = filter.value ? `?field=${encodeURIComponent(filter.value)}` : '';
  try {
    const response = await fetch(`/api/internships${query}`);
    const data = await response.json();
    // fetch does not throw on 4xx/5xx, so we check the status ourselves.
    if (!response.ok) throw new Error(data.error);

    list.replaceChildren(...data.map(createCard));
    listStatus.textContent = data.length ? `Found: ${data.length}` : 'No internships in this field yet.';
  } catch (error) {
    list.replaceChildren();
    listStatus.textContent = `Could not load the list: ${error.message}`;
  }
}

function readForm() {
  const values = new FormData(form);
  const salary = values.get('salary').trim();
  return {
    title: values.get('title'),
    company: values.get('company'),
    city: values.get('city'),
    field: values.get('field'),
    // Number('') is 0, so an empty input is sent as null and the server rejects it.
    salary: salary === '' ? null : Number(salary),
    remote: form.elements.remote.checked,
    deadline: values.get('deadline'),
    skills: values.get('skills').split(',').map((skill) => skill.trim()).filter(Boolean),
  };
}

function showMessage(text, isError) {
  formMessage.textContent = text;
  formMessage.className = isError ? 'error' : 'success';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // stay on the page
  try {
    const response = await fetch('/api/internships', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(readForm()),
    });
    const data = await response.json();
    if (!response.ok) return showMessage(data.error, true);

    form.reset();
    showMessage(`Added: ${data.title}`, false);
    filter.value = ''; // show all, so the new card is visible
    await loadList();
  } catch {
    showMessage('Could not reach the server.', true);
  }
});

filter.addEventListener('change', loadList);
loadList();
