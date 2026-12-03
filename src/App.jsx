import { Component } from "react";
import { nanoid } from "nanoid";
import data from "./users.json";
import "./App.css";
import UserList from "./components/UserList/UserList";
import Button from "./components/Button/Buttton";
import Modal from "./components/Modal/Modal";

class App extends Component {
  state = {
    users: data,
    isShowModal: false,
  };

  componentDidMount() {
    const saveData = window.localStorage.getItem("cards");
    if (saveData) {
      this.setState({ users: JSON.parse(saveData) });
    }
  }

  componentDidUpdate(_, prevState) {
    if (prevState.users.length !== this.state.users.length) {
      window.localStorage.setItem("cards", JSON.stringify(this.state.users));
    }
  }

  handleToggleModal = () => {
    this.setState((prev) => ({ isShowModal: !prev.isShowModal }));
  };

  handleAddUser = (newUser) => {
    this.setState((prev) => ({
      users: [...prev.users, { id: nanoid(), ...newUser }],
    }));
  };

  handleDelete = (userID) => {
    this.setState((prev) => ({
      users: prev.users.filter((user) => user.id !== userID),
    }));
  };

  render() {
    const { users, isShowModal } = this.state;
    return (
      <>
        <Button onOpen={this.handleToggleModal} />
        <UserList users={users} onDelete={this.handleDelete} />
        {isShowModal && (
          <Modal
            onClose={this.handleToggleModal}
            onAddUser={this.handleAddUser}
          />
        )}
      </>
    );
  }
}

export default App;