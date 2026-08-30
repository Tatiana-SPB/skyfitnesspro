'use client';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';

const store: AppStore = makeStore();

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}
