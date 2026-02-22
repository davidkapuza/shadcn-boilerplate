export function compose<Props extends object>(
  ...hocs: Array<
    (component: React.ComponentType<Props>) => React.ComponentType<Props>
  >
): (component: React.ComponentType<Props>) => React.ComponentType<Props> {
  return (component: React.ComponentType<Props>) =>
    hocs.reduceRight((wrapped, hoc) => hoc(wrapped), component);
}
