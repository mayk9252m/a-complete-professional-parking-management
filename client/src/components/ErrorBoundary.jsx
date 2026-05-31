import React, { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  reset = () => {
    localStorage.removeItem("parking_user");
    localStorage.removeItem("parking_token");
    this.setState({ error: null });
    window.location.reload();
  };

  render() {
    if (this.state.error) {
      return (
        <div className="error-screen">
          <div>
            <strong>ParkPro could not load the dashboard.</strong>
            <p>{this.state.error.message}</p>
            <button className="primary" onClick={this.reset}>Reset Session</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
