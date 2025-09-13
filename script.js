let count = 0;

const countDiv = document.getElementById('count');
const button = document.getElementById('upBtn');

button.addEventListener('click', function() {
  count += 1;
  countDiv.textContent = count;
});