// Version 2.0.0 references a declaration file that is absent from its npm package.
declare module 'react-toggle-dark-mode' {
  import type { ButtonHTMLAttributes, FC } from 'react';

  interface DarkModeSwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
    checked: boolean;
    onChange: (checked: boolean) => void;
    size?: number | string;
    moonColor?: string;
    sunColor?: string;
  }

  export const DarkModeSwitch: FC<DarkModeSwitchProps>;
}
