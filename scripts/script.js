const filterItems = document.querySelectorAll('.cars-filter li');
const carItems = document.querySelectorAll('.car');
const carsContent = document.getElementById('cars-content');

filterItems.forEach((item) => {
  item.onclick = () => {
    filterItems.forEach((el) => el.classList.remove('active'));
    item.classList.add('active');

    const filterText = item.textContent.toLowerCase();

    carItems.forEach((car) => {
      if (
        filterText === 'все марки' ||
        car.querySelector('h4').textContent.toLowerCase().includes(filterText)
      ) {
        car.style.display = 'flex';
      } else {
        car.style.display = 'none';
      }
    });
    carsContent.scrollIntoView({ behavior: 'instant' });
  };
});

// Находим все поля ввода
const carField = document.getElementById('car');
const nameField = document.getElementById('name');
const phoneField = document.getElementById('phone');

// Обработчик для поля телефона - разрешаем только цифры
phoneField.addEventListener('input', function() {
  // Удаляем всё, кроме цифр
  this.value = this.value.replace(/\D/g, '');
});


//обработчик для кнопки с id 'order-action'
document.getElementById('order-action').addEventListener('click', function () {
  //собираем поля в массив
  const fields = [carField, nameField, phoneField];

  let hasError = false;

  //проверяем поле циклом
  fields.forEach((field) => {
    if (field.value.trim() === '') {
      field.style.borderColor = 'red';
      hasError = true;
    } else {
      field.style.borderColor = 'white';
    }
  });

  // Дополнительная проверка для номера телефона
  const phoneValue = phoneField.value.replace(/\D/g, ''); // Удаляем всё, кроме цифр
  
  if (phoneValue.length < 10) {
    phoneField.style.borderColor = 'red';
    hasError = true;
    alert('Номер телефона должен содержать не менее 10 цифр');
  }

  //если все поля валидны
  if (!hasError) {
    alert(`Спасибо за заказ, ${nameField.value}! Мы скоро с вами свяжемся`);

    //очищаем поля
    fields.forEach((field) => (field.value = ''));
  }
});
