import {Component} from 'react'
import './index.css'

class SomethingWentWrongComponent extends Component {
  render() {
    const {tryAgainFunctionCall} = this.props
    return (
      <div className="something-wrong-container">
        <div className="image-container">
          <img src="" alt="failure view" />
        </div>
        <h1>Something went wrong. Please try again</h1>
        <button
          className="try-again-button"
          onClick={tryAgainFunctionCall}
          type="button"
        >
          Try again
        </button>
      </div>
    )
  }
}

export default SomethingWentWrongComponent
