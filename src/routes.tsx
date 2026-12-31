import DashboardLayout from "@/layouts/DashboardLayout";
import HomeLayout from "@/layouts/HomeLayout";
import AICoachPage from "@/pages/AICoach";
import DashboardIndex from "@/pages/Dashboard";
import HomePage from "@/pages/Home";
import Leaderboard from "@/pages/Leaderboard";
import ManageSubscription from "@/pages/ManageSubscription";
import NotFoundPage from "@/pages/NotFoundPage";
import Progress from "@/pages/Progress";
import RoomPage from "@/pages/Room";
import SoloRoom from "@/pages/Room/SoloRoom";
import { default as RoomsPage } from "@/pages/Rooms";
import { createBrowserRouter, Navigate } from "react-router";
import AuthPage from "./pages/Auth";
import PaymentSuccess from "./components/Payment/PaymentSuccess";
import PaymentFailed from "./components/Payment/PaymentFailed";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <Navigate to="home" replace />, 
      },
      {
        path: "home", 
        element: <DashboardIndex />,
      },
      {
        path: "rooms",
        element: <RoomsPage />,
      },
      {
        path: "rooms/:id",
        element: <RoomPage />,
      },
      {
        path: "rooms/solo/:id",
        element: <SoloRoom />,
      },
      {
        path: "progress",
        element: <Progress />,
      },
      {
        path: "leaderboard",
        element: <Leaderboard />,
      },
      {
        path: "ai-coach",
        element: <AICoachPage />,
      },
      {
        path: "manage-subscription",
        element: <ManageSubscription />,
      },
    ],
  },
  {
    path: "reset-password",
    element: <AuthPage />,
  },
   {
    path: "/payment/success",
    element: <PaymentSuccess />,
  },
  {
    path: "/payment/failed",
    element: <PaymentFailed />,
  },
]);

export default router;
