import classNames from "classnames";

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: "primary" | "secondary";
}

const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <button
    type='button'
    className={classNames(
      "min-h-11 rounded-[10px] border border-gold px-5 py-3 text-sm font-semibold leading-[17px] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-parchment",
      variant === "primary" ? "bg-gold text-ink hover:bg-gold/85" : "bg-parchment/5 text-parchment hover:bg-gold/15",
      className,
    )}
    {...props}
  />
);

export default Button;
