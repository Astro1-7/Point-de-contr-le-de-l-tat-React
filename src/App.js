import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Emmanuel Morel Koré",
        bio: "Développeur passionné par React, le design moderne et la création d’expériences interactives.",
        imgSrc: "https://i.pravatar.cc/250?img=3", // image aléatoire
        profession: "Frontend Developer",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <h1 className="title">Profil React – Composant de Classe</h1>

        <button className="toggle-btn" onClick={this.toggleShow}>
          {shows ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {shows && (
          <div className="profile-card">
            <img
              src={person.imgSrc}
              alt="profil"
              className="profile-img"
            />
            <h2>{person.fullName}</h2>
            <p className="profession">{person.profession}</p>
            <p className="bio">{person.bio}</p>
          </div>
        )}

        <p className="timer">
          ⏱ Temps écoulé depuis le montage : <strong>{timeSinceMount}</strong> s
        </p>
      </div>
    );
  }
}

export default App;
