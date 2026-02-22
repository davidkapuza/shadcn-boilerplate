import { rootPageRoute } from "@/pages/root";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { RootLayout } from "../layouts/root/root.layout";

const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [rootPageRoute],
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
