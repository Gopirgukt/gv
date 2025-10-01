import {RiBuildingLine} from 'react-icons/ri'
import {IoLocationOutline} from 'react-icons/io5'
import {IoMdLink} from 'react-icons/io'

import './index.css'

const ProfileRoute = props => {
  const {profileDetails} = props
  const {
    username,
    displayName,
    followersCount,
    followingCount,
    bio,
    publicReposCount,
    company,
    companyUrl,
    location,
    avatarUrl,
  } = profileDetails
  return (
    <div>
      <div className="profile-route-container">
        <div className="content-container">
          <div className="avatar-container">
            <img className="profile-avatar" src={avatarUrl} alt={displayName} />
          </div>
          <h1 className="display-name">{displayName}</h1>
          <p className="username">{username}</p>
          <div className="bio-wrapper">
            <p className="bio-text">BIO:</p>
            <p className="bio">{bio}</p>
          </div>
          <div className="followers-row-container">
            <div className="followers-row">
              <p className="blue-text">{followersCount}</p>
              <p className="static">FOLLOWERS</p>
            </div>
            <div className="vertical-line" />
            <div className="followers-row">
              <p className="blue-text">{followingCount}</p>
              <p className="static">FOLLOWING</p>
            </div>
            <div className="vertical-line" />
            <div className="followers-row">
              <p className="blue-text">{publicReposCount}</p>
              <p className="static">PUBLIC REPOS</p>
            </div>
          </div>
          <div className="company-row-container">
            <div className="detail-wrapper">
              <p className="blue-text">Company</p>
              <p className="tag">
                <span className="react-icon">
                  <RiBuildingLine />
                </span>
                {company}
              </p>
            </div>
            <div className="detail-wrapper">
              <p className="blue-text">Blog</p>
              <p className="tag">
                <span className="react-icon">
                  <IoMdLink />
                </span>
                {companyUrl}
              </p>
            </div>
            <div className="detail-wrapper">
              <p className="blue-text">Location</p>
              <p className="tag">
                <span className="react-icon">
                  <IoLocationOutline />
                </span>
                {location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileRoute
