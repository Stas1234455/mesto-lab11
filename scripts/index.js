// Находим элементы профиля, попап и поля формы.
const popup = document.querySelector('#edit-popup');
const editButton = document.querySelector('#edit-profile-button');
const closeButton = document.querySelector('#edit-popup-close-button');
const form = document.querySelector('#edit-profile-form');
const userName = document.querySelector('#user-name');
const userOccupation = document.querySelector('#user-occupation');
const nameInput = document.querySelector('#user-name-input');
const occupationInput = document.querySelector('#user-occupation-input');

// При каждом открытии заполняем поля актуальными данными.
function openPopup() {
  nameInput.value = userName.textContent;
  occupationInput.value = userOccupation.textContent;
  popup.classList.add('popup_opened');
  popup.setAttribute('aria-hidden', 'false');
  nameInput.focus();
}

function closePopup() {
  popup.classList.remove('popup_opened');
  popup.setAttribute('aria-hidden', 'true');
  editButton.focus();
}

editButton.addEventListener('click', openPopup);
closeButton.addEventListener('click', closePopup);

// Клик по фону и клавиша Escape тоже закрывают окно.
popup.addEventListener('click', function (event) {
  if (event.target === popup) {
    closePopup();
  }
});

document.addEventListener('keydown', function (event) {
  if (!popup.classList.contains('popup_opened')) return;
  if (event.key === 'Escape') {
    closePopup();
  } else if (event.key === 'Tab') {
    // Оставляем фокус клавиатуры внутри открытого диалога.
    const controls = popup.querySelectorAll('button, input');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

// Сохранение: отменяем стандартную отправку формы,
// обновляем текст и автоматически закрываем попап.
form.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!nameInput.value.trim() || !occupationInput.value.trim()) return;
  userName.textContent = nameInput.value.trim();
  userOccupation.textContent = occupationInput.value.trim();
  closePopup();
});

// Дополнительная возможность: поставить или снять лайк.
document.querySelectorAll('.card__like').forEach(function (button) {
  button.addEventListener('click', function () {
    const liked = button.classList.toggle('card__like_active');
    button.setAttribute('aria-pressed', String(liked));
  });
});
