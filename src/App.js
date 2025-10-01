import {Redirect, Route, Switch} from 'react-router-dom'

import HomepageRoute from './components/HomePageComponent'
import RepositoriesRoute from './components/RepositoriesRoute'
import AnalysisRoute from './components/AnalysisRoute'
import SpecificRepoRoute from './components/SpecificRepoRoute'
import NotFound from './components/NotFound'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/" component={HomepageRoute} />
    <Route exact path="/repositories" component={RepositoriesRoute} />
    <Route exact path="/analysis" component={AnalysisRoute} />
    <Route exact path="/repositories/:repoName" component={SpecificRepoRoute} />
    <Route path="/not-found" component={NotFound} />
    <Redirect to="not-found" />
  </Switch>
)

export default App
