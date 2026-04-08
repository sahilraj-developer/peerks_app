import React from 'react';

export type GiftCardDto = {
  _id: string;
  name: string;
  provider: string;
  pointsCost: number;
  amount: number;
  isActive?: boolean;
};

type AppContextType = {
  token: string;
  setToken: (value: string) => void;
  isBusy: boolean;
  setIsBusy: (value: boolean) => void;
  user: { id: string; name: string; email: string; pointBalance: number; college?: string } | null;
  setUser: (value: any) => void;
  giftCards: GiftCardDto[];
  setGiftCards: (value: GiftCardDto[]) => void;
  firstName: string;
  setFirstName: (value: string) => void;
  lastName: string;
  setLastName: (value: string) => void;
  college: string;
  setCollege: (value: string) => void;
  username: string;
  setUsername: (value: string) => void;
  handleGuestSignup: () => Promise<void>;
  handleGoogleSignup: () => Promise<boolean | void>;
  loadHomeData: () => Promise<void>;
};

const noop = () => {};

export const AppContext = React.createContext<AppContextType>({
  token: '',
  setToken: noop,
  isBusy: false,
  setIsBusy: noop,
  user: null,
  setUser: noop,
  giftCards: [],
  setGiftCards: noop,
  firstName: '',
  setFirstName: noop,
  lastName: '',
  setLastName: noop,
  college: '',
  setCollege: noop,
  username: '',
  setUsername: noop,
  handleGuestSignup: async () => {},
  handleGoogleSignup: async () => {},
  loadHomeData: async () => {},
});

const AppContextProvider = AppContext.Provider;

export default AppContextProvider;
