import {
  type SuspenseProps,
  Suspense,
  forwardRef,
  type ComponentType,
  type ForwardedRef,
  createElement,
  type PropsWithoutRef,
} from 'react';

export function withSuspense<Props extends object>(
  component: ComponentType<Props>,
  suspenseProps: SuspenseProps & {
    FallbackComponent?: ComponentType;
  }
) {
  const Wrapped = forwardRef<ComponentType<Props>, Props>(
    (props: PropsWithoutRef<Props>, ref: ForwardedRef<ComponentType<Props>>) =>
      createElement(
        Suspense,
        {
          fallback:
            suspenseProps.fallback ||
            (suspenseProps.FallbackComponent && createElement(suspenseProps.FallbackComponent)),
        },
        createElement(component, { ...props, ref } as Props)
      )
  );

  const name = component.displayName || component.name || 'Unknown';
  Wrapped.displayName = `withSuspense(${name})`;

  return Wrapped;
}
