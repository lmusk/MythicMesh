import { Suspense, lazy } from "react";
import { useRoutes, Outlet } from "react-router";

import MetabetsLayout from "../../Layouts/Metabets";
import { Loading } from "../components/Loader/view";

const Login = lazy(() => import("../pages/Login"));
const HomePage = lazy(() => import("../pages/Home"));
const AccountStatement = lazy(() => import("../pages/AccountStatement"));
const DepositStatement = lazy(() => import("../pages/DepositStatement"));
const WithdrawStatement = lazy(() => import("../pages/WithdrawStatement"));
// const CurrentBet = lazy(() => import("../pages/CurrentBet"));
// const ActivityLog = lazy(() => import("../pages/ActivityLog"));
// const CasinoResults = lazy(() => import("../pages/CasinoResults"));
// const LiveCasinoBets = lazy(() => import("../pages/LiveCasinoBets"));
// const SecureAuth = lazy(() => import("../pages/SecureAuth"));
// const ChangePassword = lazy(() => import("../pages/ChangePassword"));
// const Cricket = lazy(() => import("../pages/Sports/Cricket"));
// const AllCasino = lazy(() => import("../pages/AllCasino"));
// const LiveCasino = lazy(() => import("../pages/LiveCasino"));
// const PageNotFound = lazy(() => import("../pages/PageNotFound"));
// const TermsAndCondition = lazy(() => import("../pages/TermsAndCondition"));
// const ResponsibleGaming = lazy(() => import("../pages/ResponsibleGaming"));
// const CasinoDetailPage = lazy(() => import("../pages/CasinoDetailPage"));
// const GameDetailPage = lazy(() => import("../pages/GameDetail"));
// const TabSection = lazy(() => import("../sections/TabSection"));

export default function Router() {
  return useRoutes([
    { path: '/login', element: <Login /> },
    {
      path: '/',
      element: <MetabetsLayout>
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </MetabetsLayout>,
      children: [
        { element: <HomePage />, index: true },
        { path: 'account-statement', element: <AccountStatement /> },
        { path: 'deposit-statement', element: <DepositStatement />},
        { path: 'withdraw-statement', element: <WithdrawStatement />},
        // { path: 'current-bet', element: <CurrentBet /> },
        // { path: 'activity-log', element: <ActivityLog /> },
        // { path: 'casino-results', element: <CasinoResults /> },
        // { path: 'live-casino-bets', element: <LiveCasinoBets /> },
        // { path: 'secure-auth', element: <SecureAuth /> },
        // { path: 'change-password', element: <ChangePassword /> },
        // { path: 'all-sports', element: <TabSection /> },
        // { path: 'all-sports/4', element: <Cricket /> },
        // { path: 'game-details/:id', element: <GameDetailPage /> },
        // { path: 'casino-list', element: <AllCasino /> },
        // { path: 'casino-list/:id', element: <AllCasino /> },
        // { path: 'casino/:id', element: <CasinoDetailPage /> },
        // { path: 'live-casino-list', element: <LiveCasino /> },
        // { path: '*', element: <PageNotFound /> },
      ],
    },
  ]);
}