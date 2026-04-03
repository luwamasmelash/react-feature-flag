import { createContext, useEffect, useState } from "react";
import featureFlagSDataServiceCall from "../data";

export const FeatureFlagsContext = createContext(null);

export default function FeatureFlagGlobalState({ children }) {
  const [loading, setLoading] = useState(false);
  const [enableFlag, setEnableFlag] = useState({});

  async function fetchFeatureFlags() {
    try {
      setLoading(true);
      const response = await featureFlagSDataServiceCall();
      setEnableFlag(response);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      console.error(e);
    }
  }

  useEffect(() => {
    fetchFeatureFlags();
  }, []);

  return (
    <FeatureFlagsContext.Provider value={{ loading, enableFlag }}>
      {children}
    </FeatureFlagsContext.Provider>
  );
}