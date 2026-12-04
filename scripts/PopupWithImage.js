import { Popup } from "./Popup.js";

export class PopupWithImage extends Popup {
  constructor(popupSelector) {
    super(popupSelector);
    this._imageElement = this._popup.querySelector(".popup__image");
    this._captionElement = this._popup.querySelector(".popup__caption");
  }
  open(imageSrc, captionText) {
    this._imageElement.src = imageSrc;
    this._imageElement.alt = `Imagen de ${captionText}`;
    this._captionElement.textContent = captionText;
    super.open();
  }
}
