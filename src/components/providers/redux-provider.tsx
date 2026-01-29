"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { useEffect } from "react";
import { hydrate } from "@/modules/auth/auth.slice";

function Hydrator() {
  useEffect(() => {
    store.dispatch(hydrate());
  }, []);
  return null;
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <Hydrator />
      {children}
    </Provider>
  );
}