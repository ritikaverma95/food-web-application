import React from "react";

class Userclass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      userInfo: {
        name: "dummy",
        location: "default",
        avatar_url: null,
      }
    };
  }

  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/Ritika001215");
    const json = await data.json();

    this.setState({ userInfo: json });
    console.log(json);
  }

  componentWillUnmount() {
    console.log("userclass unmounted");
  }

  render() {
    const { count } = this.state;
    const { name, location, avatar_url } = this.state.userInfo;

    return (
      <div className="user-card">
        <h1>count: {count}</h1>
        <button
          onClick={() =>
            this.setState({
              count: this.state.count + 1,
            })
          }
        >
          count increase
        </button>

        <h1>Name: {name}</h1>
        {avatar_url ? (
          <img src={avatar_url} alt={name || "User avatar"} />
        ) : (
          <img src="https://via.placeholder.com/150" alt="Loading avatar..." />
        )}
        <h2>Location: {location}</h2>
        <h2>email: abc@gmail.com</h2>
      </div>
    );
  }
}

export default Userclass;
