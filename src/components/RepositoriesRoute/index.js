import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {Link, withRouter} from 'react-router-dom'

import Loader from 'react-loader-spinner'

import HeaderComponent from '../HeaderComponent'
import RepoCardComponent from '../RepoCardComponent'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class RepositoriesRoute extends Component {
  state = {
    repositoryData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getRepositories()
  }

  getRepositories = async () => {
    const userName = localStorage.getItem('userName')

    if (userName) {
      const accessToken = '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'
      const getReposUrl = `https://apis2.ccbp.in/gpv/repos/${userName}?api_key=${accessToken}`

      this.setState({
        apiStatus: apiStatusConstants.inProgress,
      })

      const response = await fetch(getReposUrl)

      if (response.ok) {
        const fetchedData = await response.json()

        const updatedData = fetchedData.map(eachRepo => ({
          id: uuidv4(),
          name: eachRepo.name,
          description:
            eachRepo.description !== null ? eachRepo.description : '',
          starsCount: eachRepo.stargazers_count,
          forksCount: eachRepo.forks_count,
          languagesData: this.getLanguagesFetchedData(eachRepo.languages),
          username: eachRepo.owner.login,
          profileImage: eachRepo.owner.avatar_url,
        }))

        this.setState({
          repositoryData: updatedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({
          apiStatus: apiStatusConstants.failure,
        })
      }
    }
  }

  getLanguagesFetchedData = languagesData => {
    const updatedLanguagesData = languagesData.map(eachLanguage => ({
      id: uuidv4(),
      name: eachLanguage.name,
    }))
    return updatedLanguagesData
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
        onClick={this.getProfileDetails}
      >
        Try Again
      </button>
    </div>
  )

  renderNoRepositoriesView = () => (
    <div className="repository-div-container">
      <img
        src="https://res.cloudinary.com/do4qwwms8/image/upload/v1637857277/Layer_3_la5wsy.png"
        alt="no repositories"
        className="no-repositories"
      />
      <h1 style={{color: 'white'}}>No Repositories Found</h1>
    </div>
  )

  renderUserNameEmpty = () => (
    <div className="repository-empty-route">
      <div className="responsive-empty-container">
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1640874789/Empty_Box_Illustration_1_t2ye5d.png"
          alt="empty repositories"
        />
        <h1 className="repositories">No Data Found</h1>
        <p>
          GitHub username is empty, please provide a valid username for
          Repositories
        </p>
        <Link to="./">
          <button type="button" className="retry-button">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  )

  renderAllRepos = () => {
    const {repositoryData} = this.state
    const userName = localStorage.getItem('userName')
    // console.log('repo', repositoryData[0])

    if (userName) {
      return repositoryData.length === 0 ? (
        this.renderNoRepositoriesView()
      ) : (
        <>
          <div className="repository-route">
            <div className="responsive-container">
              <div className="profile-div">
                <img
                  className="user-profile"
                  src={repositoryData[0].profileImage}
                  alt={repositoryData[0].username}
                />
                <h1 className="repositories">
                  <span className="blue-repo-text">
                    {repositoryData[0].username}
                  </span>
                </h1>
              </div>
              <h1 className="repositories">Repositories</h1>
              <ul className="unordered-list">
                {repositoryData.map(repo => (
                  <RepoCardComponent key={repo.id} repository={repo} />
                ))}
              </ul>
            </div>
          </div>
        </>
      )
    }
    return this.renderUserNameEmpty()
  }

  renderUiBasedOnApiStatus = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderAllRepos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {apiStatus} = this.state

    return (
      <div className="profile-repository-container">
        <div>
          <HeaderComponent />
        </div>
        {apiStatus === apiStatusConstants.initial && this.renderUserNameEmpty()}
        {this.renderUiBasedOnApiStatus()}
      </div>
    )
  }
}

export default withRouter(RepositoriesRoute)
