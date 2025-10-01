import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {HiOutlineSearch} from 'react-icons/hi'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import HeaderComponent from '../HeaderComponent'
import ProfileRoute from '../ProfileRoute'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class HomepageRoute extends Component {
  state = {
    profileDetails: {},
    username: '',
    isShowErrorMessage: false,
    apiStatus: apiStatusConstants.initial,
    showProfile: false,
  }

  setInitialState = () => {
    this.setState({
      profileDetails: {},
      username: '',
      isShowErrorMessage: false,
      apiStatus: apiStatusConstants.initial,
      showProfile: false,
    })
  }

  componentDidMount = () => {
    const userName = localStorage.getItem('userName')

    if (userName !== null) {
      this.setState(
        {
          username: userName,
        },
        this.onSearch,
      )
    }
  }

  getProfileDetails = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })
    const {username} = this.state

    if (username) {
      const accessToken = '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'
      const getProfileDetailsUrl = `https://apis2.ccbp.in/gpv/profile-details/${username}?api_key=${accessToken}`

      const response = await fetch(getProfileDetailsUrl)

      if (response.ok) {
        const fetchedData = await response.json()
        const {login, followers, following, bio} = fetchedData
        const profileDetails = {
          username: login,
          displayName: fetchedData.name ? fetchedData.name : '',
          followersCount: followers,
          followingCount: following,
          bio: bio === null ? '' : bio,
          publicReposCount: fetchedData.public_repos,
          company: fetchedData.company === null ? '' : fetchedData.company,
          companyUrl:
            fetchedData.blog && fetchedData.blog !== null
              ? fetchedData.blog
              : '',
          location: fetchedData.location !== null ? fetchedData.location : '',
          avatarUrl: fetchedData.avatar_url,
        }
        this.setState({
          showProfile: true,
          apiStatus: apiStatusConstants.success,
          isShowErrorMessage: false,
          profileDetails,
        })
      } else {
        this.setState({
          apiStatus: apiStatusConstants.failure,
          isShowErrorMessage: true,
        })
      }
    } else {
      this.setInitialState()
    }
  }

  handleOnChangeUsername = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onSearch = () => {
    const {username} = this.state
    localStorage.setItem('userName', username)
    this.getProfileDetails()
  }

  renderLoadingView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="TailSpin" color="#3B82F6" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        alt="failure view"
        src="https://res.cloudinary.com/do4qwwms8/image/upload/v1637858224/Group_7522_uzc2hm.png"
        className="failure-view-img"
      />
      <p className="failure-view-heading">
        Something went wrong. Please try again
      </p>
    </div>
  )

  renderProfileRoute = () => {
    const {profileDetails} = this.state
    return <ProfileRoute profileDetails={profileDetails} />
  }

  renderHomepageComponent = () => (
    <div className="home-page-container">
      <h1>GitHub Profile Visualizer</h1>
      <img
        alt="github profile visualizer home page"
        className="home-page-img"
        src="https://res.cloudinary.com/do4qwwms8/image/upload/v1637752561/github-home-img_aysmvj.png"
      />
    </div>
  )

  renderShowProfile = () => {
    const {showProfile} = this.state
    if (showProfile) {
      return this.renderProfileRoute()
    }
    return this.renderHomepageComponent()
  }

  renderUiBasedOnApiStatus = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderShowProfile()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {handleOnChangeUsername, handleKeyUpUsername, state} = this
    const {username, isShowErrorMessage, apiStatus} = state
    const inputStyles = isShowErrorMessage
      ? `search-input error`
      : `search-input`

    return (
      <div className="profile-container">
        <HeaderComponent />
        <div className="input-error-message-container">
          <div className="input-loader">
            <input
              className={inputStyles}
              type="search"
              placeholder="Enter github username"
              value={username}
              onChange={handleOnChangeUsername}
              onKeyUp={handleKeyUpUsername}
            />
            <button
              aria-label="searchButton"
              data-testid="searchButton"
              onClick={this.onSearch}
              type="button"
              className="search-button"
            >
              <HiOutlineSearch color="white" size={15} />
            </button>
          </div>
          {isShowErrorMessage && (
            <p style={{color: 'red'}}>Enter the valid github username</p>
          )}
        </div>
        {apiStatus === apiStatusConstants.initial &&
          this.renderHomepageComponent()}
        {this.renderUiBasedOnApiStatus()}
      </div>
    )
  }
}

export default HomepageRoute
