import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Privacy from "./pages/Privacy";
import { LANGS, PRIVACY_SLUGS, SLUGS, detectLang, pathFor } from "./lib/i18n";

export default function App() {
  return (
    <Routes>
      {LANGS.map((l) => (
        <Route key={l} path={`/${l}/${SLUGS[l]}`} element={<Landing lang={l} />} />
      ))}
      {LANGS.map((l) => (
        <Route key={`p-${l}`} path={`/${l}/${PRIVACY_SLUGS[l]}`} element={<Privacy lang={l} />} />
      ))}
      {LANGS.map((l) => (
        <Route key={`r-${l}`} path={`/${l}`} element={<Navigate to={pathFor(l)} replace />} />
      ))}
      <Route path="*" element={<Navigate to={pathFor(detectLang())} replace />} />
    </Routes>
  );
}
