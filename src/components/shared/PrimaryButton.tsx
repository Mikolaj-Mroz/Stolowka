interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function PrimaryButton({ children, onClick, type = "button" }: Props) {
  // TODO: styled CTA button (tavern theme)
  return <button type={type} onClick={onClick}>{children}</button>;
}
