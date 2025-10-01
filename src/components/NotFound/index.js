import {Link, withRouter} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-profile-container">
    <div className="not-found">
      <div className="not-found-responsive-container">
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1640254898/Group_7519_pemhu6.png"
          alt="page not found"
        />
        <h1 className="not-found-heading">PAGE NOT FOUND</h1>
        <p className="not-found-description">
          we are sorry, the page you requested could not be found Please go back
          to the homepage.
        </p>
        <Link className="go-back" to="/">
          <button className="go-back-button" type="button">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  </div>
)

export default withRouter(NotFound)
