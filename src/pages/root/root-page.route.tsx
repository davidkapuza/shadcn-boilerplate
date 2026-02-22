import React from "react";
import { compose, withSuspense } from "@/shared/lib/react";
import { RootPageSkeleton } from "./root-page.skeleton";
import { type RouteObject } from "react-router";
import { pathKeys } from "@/shared/lib/react-router";
import { withErrorBoundary } from "react-error-boundary";
import { ErrorHandler } from "@/shared/components/error-handler";

const RootPage = React.lazy(() =>
  import("./root-page.ui").then((module) => ({ default: module.RootPage })),
);

const enhance = compose(
  (component) =>
    withSuspense(component, {
      FallbackComponent: RootPageSkeleton,
    }),
  (component) =>
    withErrorBoundary(component, { FallbackComponent: ErrorHandler }),
);

export const rootPageRoute: RouteObject = {
  path: pathKeys.root,
  Component: enhance(RootPage),
};
