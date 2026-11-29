import './index.css'
import {Component} from 'react'

class Welcome extends Component {
  state = {isSubscribed: false}
  toggleSubscription = () =>
    this.setState(prevState => ({
      isSubscribed: !prevState.isSubscribed,
    }))

  authIsSub = () => {
    const {isSubscribed} = this.state
    if (isSubscribed === true) {
      return (
        <button type="button" onClick={this.toggleSubscription}>
          {' '}
          Subscribed
        </button>
      )
    }
    return (
      <button type="button" onClick={this.toggleSubscription}>
        Subscribe
      </button>
    )
  }

  render() {
    return (
      <div className="bgcontainer">
        <h1 className="heading">Welcome</h1>
        <p className="para">Thank you! Happy Learning</p>
        {this.authIsSub()}
      </div>
    )
  }
}

export default Welcome
