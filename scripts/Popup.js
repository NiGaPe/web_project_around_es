export class Popup {
  constructor(popupSelector) {
    this._popup = document.querySelector(popupSelector);
    this._closeButton = this._popup.querySelector(".popup__close");
    this._handleEscClose = this._handleEscClose.bind(this); //Bind ensures that the context of "this" inside _handleEscClose refers to the instance of the Popup class, not to the element that receives the event (document).
  }
  open() {
    this._popup.classList.add("popup_is-opened");
    document.addEventListener("keydown", this._handleEscClose);
  }
  close() {
    this._popup.classList.remove("popup_is-opened");
    document.removeEventListener("keydown", this._handleEscClose);
  }
  setEventListeners() {
    this._closeButton.addEventListener("click", () => {
      this.close();
    });

    this._popup.addEventListener("click", (evt) => {
      if (!evt.target.classList.contains("popup")) return;

      this.close();
    });
  }
  _handleEscClose(evt) {
    if (evt.key !== "Escape") return;
    this.close();
  }
}
