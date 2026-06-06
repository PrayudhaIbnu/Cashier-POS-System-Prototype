import { createBrowserRouter } from "react-router";
import { LoginPage } from "./components/LoginPage";
import { CashierPage } from "./components/CashierPage";
import { PaymentPage } from "./components/PaymentPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/cashier",
    Component: CashierPage,
  },
  {
    path: "/payment",
    Component: PaymentPage,
  },
]);
