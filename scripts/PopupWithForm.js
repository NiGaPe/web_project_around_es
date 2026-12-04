import { Popup } from "./Popup.js";

export class PopupWithForm extends Popup {
  constructor(popupSelector, handleFormSubmit) {
    super(popupSelector);
    this._handleFormSubmit = handleFormSubmit;
    this._formElement = this._popup.querySelector(".popup__form");
  }
  setEventListeners() {
    this._formElement.addEventListener("submit", (evt) => {
      evt.preventDefault();
      if (!this._formElement.checkValidity()) return; // Checks if the form is valid before proceeding, works as a safeguard in case the form is submitted without validation
      this._handleFormSubmit(this._getInputValues());
    });
    super.setEventListeners();
  }
  close() {
    super.close();
    this._formElement.reset();
  }
  _getInputValues() {
    const formValues = {};
    const inputList = this._formElement.querySelectorAll(".popup__input");

    inputList.forEach((input) => {
      formValues[input.name] = input.value;
    });
    return formValues;
  }
}
