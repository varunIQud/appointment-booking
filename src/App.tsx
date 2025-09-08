import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";
import { LoginPage } from "./pages/auth";
import DashboardPage from "./pages/protected/dashboard-page";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Outlet />}>
      <Route index element={<LoginPage />} />
      <Route path="/dashboard" element={<Outlet />}>
        <Route index element={<DashboardPage />} />
      </Route>
    </Route>
  )
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
