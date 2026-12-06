import { Card } from "./Card.js";
import { FormValidator } from "./FormValidator.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { UserInfo } from "./UserInfo.js";
import { Section } from "./Section.js";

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
const cardsSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      const card = new Card(
        item.name,
        item.link,
        "#card-template",
        handleCardClick,
      );
      cardsSection.addItem(card.generateCard());
    },
  },
  ".cards__list",
);
const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description",
});
const editProfilePopupController = new PopupWithForm(
  "#edit-popup",
  (formValues) => {
    userInfo.setUserInfo({
      name: formValues.name,
      description: formValues.description,
    });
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
    cardsSection.addItem(card.generateCard());
    newCardPopupController.close();
  },
);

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

function fillProfileForm() {
  const { name, description } = userInfo.getUserInfo();
  profileNameInput.value = name;
  profileDescriptionInput.value = description;

  profileValidator.resetValidation();
}

function resetNewCardForm() {
  newCardValidator.resetValidation();
}

function handleOpenEditModal() {
  fillProfileForm();
  editProfilePopupController.open();
}

cardsSection.renderItems();

editProfileBtn.addEventListener("click", handleOpenEditModal);

addCardBtn.addEventListener("click", () => {
  resetNewCardForm();
  newCardPopupController.open();
});
