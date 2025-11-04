import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    total: 0,
    heads: 0,
    tails: 0,
    tossImage: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
  }

  onClickButton = () => {
    const tossResult = Math.floor(Math.random() * 2)
    this.setState(prevState => ({
      total: prevState.total + 1,
      heads: tossResult === 0 ? prevState.heads + 1 : prevState.heads,
      tails: tossResult === 1 ? prevState.tails + 1 : prevState.tails,
      tossImage:
        tossResult === 0
          ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/tails-img.png',
    }))
  }

  render() {
    const {total, heads, tails, tossImage} = this.state

    return (
      <div className="bg-container">
        <div className="coin-toss-container">
          <h1>Coin Toss Game</h1>
          <p>Heads (or) Tails</p>
          <img className="toss-image" src={tossImage} alt="toss result" />
          <button className="button" type="button" onClick={this.onClickButton}>
            Toss Coin
          </button>
          <div className="results-container">
            <p className="result">Total: {total}</p>
            <p className="result">Heads: {heads}</p>
            <p className="result">Tails: {tails}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
