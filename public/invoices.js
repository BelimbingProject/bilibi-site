const example = document.querySelector('.folder');
const question = example.querySelector('select');
const rows = example.querySelectorAll('tbody tr');
const result = example.querySelector('output');

function showAnswer() {
  const { answer, count } = question.selectedOptions[0].dataset;
  rows.forEach(row => row.classList.toggle('match', row.dataset.group === question.value));
  result.querySelector('span').textContent = count === '1' ? '1 invoice' : count + ' invoices';
  result.querySelector('strong').textContent = answer;
}

question.addEventListener('change', showAnswer);
showAnswer();
example.querySelector('.query span').hidden = true;
question.hidden = false;
