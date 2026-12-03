import { Component } from "react";
import { createPortal } from "react-dom";
import style from "./Modal.module.css";

const modal = document.getElementById("root-modal");

class Modal extends Component {
  state = {
    name: "",
    age: "",
    email: "",
  };

  componentDidMount() {
    window.addEventListener("keydown", this.handleEscCloseModal);
  }

  componentWillUnmount() {
    window.removeEventListener("keydown", this.handleEscCloseModal);
  }

  handleEscCloseModal = (evt) => {
    if (evt.code === "Escape") {
      this.props.onClose();
    }
  };

  handleBackdropClose = (evt) => {
    if (evt.target === evt.currentTarget) {
      this.props.onClose();
    }
  };

  handleChange = (evt) => {
    const { name, value } = evt.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (evt) => {
    evt.preventDefault();
    const { name, age, email } = this.state;
    if (!name.trim() || !email.trim()) return;
    this.props.onAddUser({
      name: name.trim(),
      age: Number(age) || 0,
      email: email.trim(),
      isActive: true,
    });
    this.setState({ name: "", age: "", email: "" });
    this.props.onClose();
  };

  render() {
    const { name, age, email } = this.state;
    const { onClose } = this.props;
    return createPortal(
      <div className={style.backdrop} onClick={this.handleBackdropClose}>
        <div className={style.modal}>
          <form className={style.form} onSubmit={this.handleSubmit}>
            <button onClick={onClose} className={style.close} type="button">
              X
            </button>
            <input
              type="text"
              name="name"
              value={name}
              onChange={this.handleChange}
              placeholder="Ім'я"
            />
            <input
              type="text"
              name="age"
              value={age}
              onChange={this.handleChange}
              placeholder="Вік"
            />
            <input
              type="text"
              name="email"
              value={email}
              onChange={this.handleChange}
              placeholder="Пошта"
            />
            <button type="submit">Відправити</button>
          </form>
        </div>
      </div>,
      modal
    );
  }
}

export default Modal;