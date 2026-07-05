import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { PlayerPage } from "./pages/PlayerPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="watch/:encodedPath" element={<PlayerPage />} />
      </Route>
    </Routes>
  );
}

export default App;
