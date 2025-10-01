import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'

import './index.css'

class HeaderComponent extends Component {
  renderHeaderComponent = () => {
    const {history} = this.props
    const {pathname} = history.location

    const isProfileActive = pathname === `/`
    const isRepositoriesActive = pathname === `/repositories`
    const isAnalysisActive = pathname === `/analysis`

    const profileClassName = isProfileActive
      ? 'header-button active-header-button'
      : 'header-button'
    const repositoriesClassName = isRepositoriesActive
      ? 'header-button active-header-button'
      : 'header-button'
    const analysisClassName = isAnalysisActive
      ? 'header-button active-header-button'
      : 'header-button'

    return (
      <nav>
        <ul className="un-ordered-list-1 ">
          <div className="header-container">
            <li>
              <div className="left-container">
                <Link to="/" style={{textDecoration: 'none'}}>
                  <h1 className="project-name-heading">
                    GitHub Profile visualizer
                  </h1>
                </Link>
              </div>
            </li>
            <div className="right-container">
              <li>
                <Link to="/" style={{textDecoration: 'none'}}>
                  <button type="button" className={profileClassName}>
                    Home
                  </button>
                </Link>
              </li>
              <li>
                <Link to="/repositories" style={{textDecoration: 'none'}}>
                  <button
                    id="repo"
                    type="button"
                    className={repositoriesClassName}
                  >
                    Repositories
                  </button>
                </Link>
              </li>
              <li>
                <Link to="/analysis" style={{textDecoration: 'none'}}>
                  <button type="button" className={analysisClassName}>
                    Analysis
                  </button>
                </Link>
              </li>
            </div>
          </div>
        </ul>
      </nav>
    )
  }

  render() {
    return (
      <div data-testid="header-container">{this.renderHeaderComponent()}</div>
    )
  }
}

export default withRouter(HeaderComponent)
