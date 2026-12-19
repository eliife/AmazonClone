import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Home: undefined;
  Profile: undefined;
  Cart: undefined;
  Categories: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  Products: { category?: string; deals?: boolean } | undefined;
  ProductDetail: { productId: number };
  Login: undefined;
  Register: { email?: string } | undefined;
};