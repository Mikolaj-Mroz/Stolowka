interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function PrimaryButton({ children, onClick, type = "button" }: Props) {
  // TODO: stylowany przycisk CTA (motyw tawerny)
  return <button type={type} onClick={onClick}>{children}</button>;
}
