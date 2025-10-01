import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {withRouter} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {CgGitFork} from 'react-icons/cg'

import Loader from 'react-loader-spinner'

import HeaderComponent from '../HeaderComponent'

import './index.css'
import PiechartWithPaddingComponent from '../PiechartWithPaddingComponent'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class SpecificRepoRoute extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    selectedRepo: {},
  }

  componentDidMount() {
    this.getClickedRepoDetails()
  }

  getClickedRepoDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {repoName} = params

    const userName = localStorage.getItem('userName')

    const accessToken = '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'
    const getSpecificRepoUrl = `https://apis2.ccbp.in/gpv/specific-repo/${userName}/${repoName}?api_key=${accessToken}`

    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const response = await fetch(getSpecificRepoUrl)

    if (response.ok) {
      const fetchedData = await response.json()
      const selectedRepo = {
        id: uuidv4(),
        name: fetchedData.name,
        description:
          fetchedData.description !== null ? fetchedData.description : '',
        starsCount: fetchedData.stargazers_count,
        forksCount: fetchedData.forks_count,
        languagesData: this.getLanguages(fetchedData.lanuages),
        issuesCount: fetchedData.open_issues_count,
        contributorsData: this.getContributors(fetchedData.contributors),
        watchersCount: fetchedData.watchers_count,
      }

      this.setState({
        selectedRepo,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  getLanguages = languages => {
    const updatedLanguagesData = languages.map(eachLanguage => ({
      id: uuidv4(),
      name: eachLanguage.name,
      value: eachLanguage.value,
    }))
    return updatedLanguagesData
  }

  getContributors = contributors => {
    const updatedContributorsData = contributors.map(eachContributor => ({
      id: uuidv4(),
      avatar_url: eachContributor.avatar_url,
    }))
    return updatedContributorsData
  }

  getPieChartDataOfLanguages = () => {
    const {selectedRepo} = this.state
    const selectedRepoLanguages = selectedRepo.languagesData
    const pieChartData = []
    selectedRepoLanguages.forEach(eachName => {
      pieChartData.push({
        name: eachName.name,
        value: eachName.value,
      })
    })
    return pieChartData
  }

  handleRepoClickEvent = () => {
    const {match, history} = this.props
    const {params} = match
    const {username} = params
    history.push({pathname: `/${username}/repositories`})
  }

  renderLoadingView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="Oval" color="#3B82F6" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-specific-container">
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
        onClick={this.getClickedRepoDetails}
      >
        Try Again
      </button>
    </div>
  )

  renderClickedRepoDetails = () => {
    const {selectedRepo} = this.state
    const {
      name,
      description,
      starsCount,
      forksCount,
      languagesData,
      contributorsData,
      issuesCount,
      watchersCount,
    } = selectedRepo
    const listOfColors = ['pink', 'green', 'blue', 'red', 'yellow']
    const slicedContributors = contributorsData.slice(0, 5)
    const membersString = slicedContributors.length > 1 ? 'Members' : `Member`
    return (
      <div>
        <div className="specific-repo-details-container">
          <div className="responsive-specific-container">
            <div className="specific-repo-container">
              <h1 className="repo-name">{name}</h1>
              <p>{description}</p>
              <div className="languages-wrapper">
                {languagesData.map(language => {
                  const randomClassNameGenerator =
                    listOfColors[
                      Math.floor(Math.random() * listOfColors.length)
                    ]
                  return (
                    <div
                      key={language.id}
                      className={`language ${randomClassNameGenerator}`}
                    >
                      <p>{language.name}</p>
                    </div>
                  )
                })}
              </div>
              <div className="stars-rwo-wrapper">
                <div className="icon-text-wrapper">
                  <AiFillStar className="star-icon" />
                  <p>{starsCount}</p>
                </div>
                <div className="icon-text-wrapper">
                  <CgGitFork />
                  <p>{forksCount}</p>
                </div>
              </div>
              <div className="commits-row-wrapper">
                <div className="commits-count-container">
                  <p>Watchers Counts</p>
                  <p>{watchersCount}</p>
                </div>
                <div className="commits-count-container">
                  <p>Issues Counts</p>
                  <p>{issuesCount}</p>
                </div>
              </div>
              <h1 className="bold-text">Contributors :</h1>
              <p>
                {contributorsData.length} {membersString}
              </p>
              <div className="contributors-avatars-wrapper">
                {slicedContributors.map(contributor => (
                  <img
                    key={contributor.id}
                    className="contributors-pic"
                    src={contributor.avatar_url}
                    alt="contributor profile"
                  />
                ))}
                {contributorsData.length > 5 && (
                  <div className="more-contributors-container">
                    <p>+{contributorsData.length - 5}</p>
                  </div>
                )}
              </div>
              <div className="pie-chart-container">
                <h1 className="bold-text">Languages :</h1>
              </div>
              <PiechartWithPaddingComponent
                data={this.getPieChartDataOfLanguages()}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  renderUiBasedOnApiStatus = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderClickedRepoDetails()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="profile-container">
        <div>
          <HeaderComponent />
        </div>
        {this.renderUiBasedOnApiStatus()}
      </div>
    )
  }
}

export default withRouter(SpecificRepoRoute)
