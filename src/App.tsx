import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import { LANGS, SLUGS, detectLang, pathFor } from "./lib/i18n";

export default function App() {
  return (
    <Routes>
      {LANGS.map((l) => (
        <Route key={l} path={`/${l}/${SLUGS[l]}`} element={<Landing lang={l} />} />
      ))}
      {LANGS.map((l) => (
        <Route key={`r-${l}`} path={`/${l}`} element={<Navigate to={pathFor(l)} replace />} />
      ))}
      <Route path="*" element={<Navigate to={pathFor(detectLang())} replace />} />
    </Routes>
  );
}
