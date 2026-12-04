import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import BundleProvider from "./context/BundleProvider.jsx";

import LoadingScreen from "./components/common/LoadingScreen/LoadingScreen";

import { initializeBundleData } from "./data/bundleData";

import { loadBundleData } from "./services/bundleApi";

import "./assets/css/global.css";

const root = createRoot(document.getElementById("root"));

root.render(<LoadingScreen />);

async function bootstrap() {
  const result = await loadBundleData();

  initializeBundleData(result.data);

  if (result.source === "local") {
    console.warn(
      "Bundle API unavailable. Using local catalogue data.",
      result.error,
    );
  }

  root.render(
    <StrictMode>
      <BundleProvider>
        <App />
      </BundleProvider>
    </StrictMode>,
  );
}

bootstrap();
