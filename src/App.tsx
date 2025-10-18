import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout, PrivateRoute } from './components'
import { ErrorBoundary } from './utils/ErrorBoundary'
import { UserProvider } from './context/UserProvider'
import './App.css'

const Characters = lazy(() => import('./pages/Characters'))
const CharacterDetail = lazy(() => import('./pages/CharacterDetail'))
const Episodes = lazy(() => import('./pages/Episodes'))
const EpisodeDetail = lazy(() => import('./pages/EpisodeDetail'))
const Home = lazy(() => import('./pages/Home'))
const Login = lazy(() => import('./pages/Login'))
const Logout = lazy(() => import('./pages/Logout'))
const Locations = lazy(() => import('./pages/Locations'))
const LocationDetail = lazy(() => import('./pages/LocationDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))

export const App = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route
            index
            element={
              <ErrorBoundary>
                <Home />
              </ErrorBoundary>
            }
          />
          <Route element={<PrivateRoute />}>
            <Route path='/characters'>
              <Route
                index
                element={
                  <ErrorBoundary>
                    <Characters />
                  </ErrorBoundary>
                }
              />
              <Route
                path=':id'
                element={
                  <ErrorBoundary>
                    <CharacterDetail />
                  </ErrorBoundary>
                }
              />
            </Route>
            <Route path='/episodes'>
              <Route
                index
                element={
                  <ErrorBoundary>
                    <Episodes />
                  </ErrorBoundary>
                }
              />
              <Route
                path=':id'
                element={
                  <ErrorBoundary>
                    <EpisodeDetail />
                  </ErrorBoundary>
                }
              />
            </Route>
            <Route path='/locations'>
              <Route
                index
                element={
                  <ErrorBoundary>
                    <Locations />
                  </ErrorBoundary>
                }
              />
              <Route
                path=':id'
                element={
                  <ErrorBoundary>
                    <LocationDetail />
                  </ErrorBoundary>
                }
              />
            </Route>
          </Route>
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path='/logout' element={<Logout />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </UserProvider>
  )
}
