import {Link, withRouter} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {CgGitFork} from 'react-icons/cg'
import './index.css'

const RepoCardComponent = props => {
  const {repository} = props

  const listOfColors = ['pink', 'green', 'blue', 'red', 'yellow']

  const {
    name,
    description,
    starsCount,
    forksCount,
    languagesData,
    id,
  } = repository
  return (
    <li className="repo-container-li" key={id}>
      <Link className="repo-main-container" to={`/repositories/${name}`}>
        <div role="button" className="repo-container-div" tabIndex={0}>
          <h1 className="repo-name">{name}</h1>
          <p className="description">{description}</p>
          <div className="languages-wrapper">
            {languagesData.map(language => {
              const randomClassNameGenerator =
                listOfColors[Math.floor(Math.random() * listOfColors.length)]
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
              <p className="count">{starsCount}</p>
            </div>
            <div className="icon-text-wrapper">
              <CgGitFork />
              <p className="count">{forksCount}</p>
            </div>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default withRouter(RepoCardComponent)
