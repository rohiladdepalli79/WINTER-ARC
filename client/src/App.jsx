import { useApp } from "./context/AppContext.jsx";
import Home from "./pages/Home.jsx";
import Arc from "./pages/Arc.jsx";
import Rank from "./pages/Rank.jsx";
import Profile from "./pages/Profile.jsx";
import BottomNav from "./components/BottomNav.jsx";
import BottomSheet from "./components/BottomSheet.jsx";
import FocusTimer from "./components/FocusTimer.jsx";
import Workout from "./components/Workout/Workout.jsx";

export default function App() {
  const { state, setTab } = useApp();
  const page = {
    home: <Home />,
    arc: <Arc />,
    rank: <Rank />,
    profile: <Profile />
  }[state.tab];

  return (
    <>
      <main id="app">{page}</main>
      <BottomNav tab={state.tab} onChange={setTab} />
      <BottomSheet />
      <FocusTimer />
      <Workout />
    </>
  );
}
