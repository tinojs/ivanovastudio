import {
  LucideCheck,
  LucideCirclePlus,
  LucideLogIn,
  LucideLogOut,
  LucidePhone,
  LucideUser,
} from "lucide-react";

interface IconProps {
  color: string;
  size?: number;
}

export const CheckIcon = ({ color, size = 16 }: IconProps) => {
  return <LucideCheck size={size} color={color} />;
};

export const LogoutIcon = ({ color, size = 16 }: IconProps) => {
  return <LucideLogOut size={size} color={color} />;
};

export const LoginIcon = ({ color, size = 16 }: IconProps) => {
  return <LucideLogIn size={size} color={color} />;
};

export const AddIcon = ({ color, size = 16 }: IconProps) => {
  return <LucideCirclePlus size={size} color={color} />;
};

export const ProfileIcon = ({ color, size = 16 }: IconProps) => {
  return <LucideUser size={size} color={color} />;
};

export const PhoneIcon = ({ color, size = 16 }: IconProps) => {
  return <LucidePhone size={size} color={color} />;
};
