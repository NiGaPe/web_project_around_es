import { Card } from "./Card.js";
import { FormValidator } from "./FormValidator.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { PopupWithForm } from "./PopupWithForm.js";

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inputErrorClass: "popup__input_type_error",
  errorVisibleClass: "popup__error_visible",
  inactiveButtonClass: "popup__button_disabled",
};

const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const imagePopup = new PopupWithImage("#image-popup");
const handleCardClick = (link, name) => {
  imagePopup.open(link, name);
};
const editProfilePopupController = new PopupWithForm(
  "#edit-popup",
  (formValues) => {
    profileTitle.textContent = formValues.name;
    profileDescription.textContent = formValues.description;
    editProfilePopupController.close();
  },
);
const newCardPopupController = new PopupWithForm(
  "#new-card-popup",
  (formValues) => {
    const card = new Card(
      formValues["place-name"],
      formValues.link,
      "#card-template",
      handleCardClick,
    );
    renderCard(card.generateCard(), cardContainer);
    newCardPopupController.close();
  },
);

const cardContainer = document.querySelector(".cards__list");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const editProfileForm = document.querySelector("#edit-profile-form");
const editProfileBtn = document.querySelector(".profile__edit-button");
const editProfilePopup = document.querySelector("#edit-popup");
const profileNameInput = editProfilePopup.querySelector(
  ".popup__input_type_name",
);
const profileDescriptionInput = editProfilePopup.querySelector(
  ".popup__input_type_description",
);
const addCardBtn = document.querySelector(".profile__add-button");
const newCardForm = document.querySelector("#new-card-form");

const profileValidator = new FormValidator(validationConfig, editProfileForm);
profileValidator.setEventListeners();
const newCardValidator = new FormValidator(validationConfig, newCardForm);

newCardValidator.setEventListeners();
editProfilePopupController.setEventListeners();
newCardPopupController.setEventListeners();
imagePopup.setEventListeners();

function renderCard(card, container) {
  container.prepend(card);
}

function fillProfileForm() {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;

  profileValidator.resetValidation();
}

function resetNewCardForm() {
  newCardForm.reset();
  newCardValidator.resetValidation();
}

function handleOpenEditModal() {
  fillProfileForm();
  editProfilePopupController.open();
}

initialCards.forEach((item) => {
  const card = new Card(
    item.name,
    item.link,
    "#card-template",
    handleCardClick,
  );
  const cardElement = card.generateCard();
  renderCard(cardElement, cardContainer);
});

editProfileBtn.addEventListener("click", handleOpenEditModal);

addCardBtn.addEventListener("click", () => {
  resetNewCardForm();
  newCardPopupController.open();
});
