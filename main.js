'use strict';
const form = document.getElementById('quoteForm');
const submit = form.querySelector('[type=submit]');
const error = document.getElementById('error');
const result = document.getElementById('result');
const message = document.getElementById('message');
const send = document.getElementById('send');
const status = document.getElementById('status');
submit.disabled = false;

// strip control characters and collapse whitespace
const clean = (v) => v.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = ['name', 'from', 'to', 'items'].map((id) => document.getElementById(id));
  const empty = fields.filter((f) => !clean(f.value));
  fields.forEach((f) => f.setAttribute('aria-invalid', String(empty.includes(f))));
  if (empty.length) {
    error.textContent = 'Fill in your name, both suburbs and what needs moving.';
    result.hidden = true;
    empty[0].focus();
    return;
  }
  error.textContent = '';
  const [name, from, to, items] = fields.map((f) => clean(f.value));
  const day = document.getElementById('when').value;
  const lines = [`Hi T-R, it's ${name}. I'd like a price for a move.`, `From: ${from}`, `To: ${to}`, `Moving: ${items}`];
  if (/^\d{4}-\d{2}-\d{2}$/.test(day)) lines.push(`Preferred day: ${day.split('-').reverse().join('/')}`);
  message.value = lines.join('\n');
  send.href = `sms:+61475637013?&body=${encodeURIComponent(message.value)}`;
  result.hidden = false;
  send.focus();
});

document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Message copied. Paste it into a text to 0475 637 013.';
  } catch {
    message.select();
    status.textContent = 'Message selected. Copy it, then text it to 0475 637 013.';
  }
});

// If no email app opens, show the address and copy it instead
const mailLink = document.getElementById('creditMail');
const mailNote = document.getElementById('mailNote');
mailLink.addEventListener('click', () => {
  const address = 'rileyjohlson@gmail.com';
  setTimeout(async () => {
    if (document.hidden) return;
    let copied = false;
    try { await navigator.clipboard.writeText(address); copied = true; } catch { /* clipboard blocked */ }
    mailNote.textContent = copied ? `No email app opened. Address copied: ${address}` : `No email app opened. Email: ${address}`;
  }, 1500);
});
