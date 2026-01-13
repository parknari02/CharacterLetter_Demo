import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-[500px] min-h-screen bg-white shadow-xl">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
