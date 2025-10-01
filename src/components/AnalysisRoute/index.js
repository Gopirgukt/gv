import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import HeaderComponent from '../HeaderComponent'
import LineChartComponent from '../LineChartComponent'
import PiechartWithPaddingComponent from '../PiechartWithPaddingComponent'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class AnalysisRoute extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    quarterCommitCount: [],
    langRepoCount: [],
    langCommitCount: [],
    repoCommitCount: [],
    user: {},
  }

  componentDidMount() {
    this.getGitHubProfileAnalysisData()
  }

  getGitHubProfileAnalysisData = async () => {
    const userName = localStorage.getItem('userName')

    if (userName) {
      const accessToken = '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'
      const analysisRepoUrl = `https://apis2.ccbp.in/gpv/profile-summary/${userName}?api_key=${accessToken}`
      this.setState({
        apiStatus: apiStatusConstants.inProgress,
      })
      const response = await fetch(analysisRepoUrl)
      if (response.ok) {
        const fetchedData = await response.json()
        const {
          quarterCommitCount,
          langRepoCount,
          langCommitCount,
          repoCommitCount,
          user,
        } = fetchedData
        this.setState({
          apiStatus: apiStatusConstants.success,
          quarterCommitCount,
          langRepoCount,
          langCommitCount,
          repoCommitCount,
          user,
        })
      } else {
        this.setState({
          apiStatus: apiStatusConstants.failure,
        })
      }
    }
  }

  renderQuarterPerCommitCount = () => {
    const {quarterCommitCount} = this.state
    const data = []
    const keyNames = Object.keys(quarterCommitCount)
    keyNames.forEach(keyName => {
      data.push({quarter: keyName, count: quarterCommitCount[keyName]})
    })
    return <LineChartComponent data={data} />
  }

  renderLanguagePerReposPieChart = () => {
    const {langRepoCount} = this.state
    const data = []
    const keyNames = Object.keys(langRepoCount)
    keyNames.forEach(keyName => {
      data.push({name: keyName, value: langRepoCount[keyName]})
    })
    return <PiechartWithPaddingComponent data={data} />
  }

  renderLanguagePerCommitsPieChart = () => {
    const {langCommitCount} = this.state
    const data = []
    const keyNames = Object.keys(langCommitCount)
    keyNames.forEach(keyName => {
      data.push({name: keyName, value: langCommitCount[keyName]})
    })
    return <PiechartWithPaddingComponent data={data} />
  }

  descendingSort = (a, b) => {
    if (a.value < b.value) {
      return 1
    }
    if (a.value > b.value) {
      return -1
    }
    return 0
  }

  renderCommentPerRepo = () => {
    const {repoCommitCount} = this.state
    const data = []
    const keyNames = Object.keys(repoCommitCount)
    keyNames.forEach(keyName => {
      data.push({name: keyName, value: repoCommitCount[keyName]})
    })
    const slicedData = data.sort(this.descendingSort).slice(0, 10)
    return <PiechartWithPaddingComponent data={slicedData} />
  }

  renderNoAnalysisView = () => (
    <div className="repository-div-container">
      <img
        src="https://res.cloudinary.com/do4qwwms8/image/upload/v1637857277/Layer_3_la5wsy.png"
        alt="no analysis"
        className="no-repositories"
      />
      <h1 style={{color: 'white'}}>No Analysis Found</h1>
    </div>
  )

  renderUi = () => {
    const {
      quarterCommitCount,
      langRepoCount,
      langCommitCount,
      repoCommitCount,
      user,
    } = this.state

    return quarterCommitCount.length === 0 ||
      langRepoCount.length === 0 ||
      langCommitCount === 0 ||
      repoCommitCount === 0 ? (
      this.renderNoAnalysisView()
    ) : (
      <div className="analysis-route">
        <div className="responsive-container">
          <div className="profile-div">
            <img
              className="user-profile"
              src={user.avatarUrl}
              alt={user.login}
            />
            <h1 className="repositories">
              <span className="blue-repo-text">{user.login}</span>
            </h1>
          </div>
          <h2>Analysis</h2>
          {this.renderQuarterPerCommitCount()}
          <div className="first-row-pieCharts">
            <div className="language-per-repos-pie-chart">
              <h2>Language Per Repos</h2>
              {this.renderLanguagePerReposPieChart()}
            </div>
            <div className="language-per-commits-pie-chart">
              <h2>Language Per Commits</h2>
              {this.renderLanguagePerCommitsPieChart()}
            </div>
          </div>
          <div>
            <h2>Commits Per Repo (Top 10)</h2>
            {this.renderCommentPerRepo()}
          </div>
        </div>
      </div>
    )
  }

  renderLoadingView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="Oval" color="#3B82F6" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container-repositories">
      <img
        alt="failure view"
        src="https://res.cloudinary.com/do4qwwms8/image/upload/v1637858224/Group_7522_uzc2hm.png"
        className="failure-view-img"
      />
      <p className="failure-view-heading">
        Something went wrong. Please try again
      </p>
      <button
        type="button"
        className="retry-button"
        onClick={this.getOriginalsData}
      >
        Try Again
      </button>
    </div>
  )

  renderUiBasedOnApiStatus = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderUi()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  renderUserNameEmpty = () => (
    <div className="repository-empty-route">
      <div className="responsive-empty-container">
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1640874789/Empty_Box_Illustration_1_t2ye5d.png"
          alt="empty analysis"
        />
        <h1 className="repositories">No Data Found</h1>
        <p>
          GitHub username is empty, please provide a valid username for Analysis
        </p>
        <Link to="./">
          <button type="button" className="retry-button">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  )

  render() {
    const {apiStatus} = this.state

    return (
      <div className="profile-analysis-container">
        <HeaderComponent />
        {apiStatus === apiStatusConstants.initial && this.renderUserNameEmpty()}
        {this.renderUiBasedOnApiStatus()}
      </div>
    )
  }
}

export default withRouter(AnalysisRoute)
