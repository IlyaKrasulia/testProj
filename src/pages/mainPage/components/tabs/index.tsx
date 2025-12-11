import { Center, SegmentedControl } from "@mantine/core";
import { FC } from "react";

import styles from "./main.module.css";

interface IProps {
  value: string;
  onChangeValue: (value: string) => void;
}

export const Tabs: FC<IProps> = ({ value, onChangeValue }) => {
  return (
    <Center>
      <SegmentedControl
        value={value}
        onChange={onChangeValue}
        data={[
          { label: "Фіз. особа", value: "physical" },
          { label: "Юр. особа", value: "legal" },
        ]}
        radius="md"
        size="md"
        color="#2F3245"
        transitionDuration={200}
        classNames={{
          root: styles.root,
          label: styles.label,
          indicator: styles.indicator,
        }}
      />
    </Center>
  );
};
