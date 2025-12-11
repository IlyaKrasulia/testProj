import { Text, UnstyledButton } from "@mantine/core";
import styles from "./main.module.css";

import { FC } from "react";

interface IProps {
  icon: string;
  method: string;
  onClick: () => void;
  isActive: boolean;
}

export const PayMethodButton: FC<IProps> = ({ icon, method, onClick, isActive }) => {
  return (
    <UnstyledButton className={`${styles.container} ${isActive && styles.active}`} onClick={onClick}>
      <img className={`${styles.icon} ${isActive && styles.activeImg}`} src={icon} />
      <Text className={styles.title}>{method}</Text>
    </UnstyledButton>
  );
};
