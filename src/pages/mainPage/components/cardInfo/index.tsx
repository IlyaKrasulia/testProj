import { Box, Flex, Input, Text } from "@mantine/core";

import styles from "./main.module.css";

export const CardInfo = () => {
  return (
    <Box>
      <Text mb={"sm"} fw={'600'} color="#c5c7ca">Введіть наступні данні</Text>
      <div className={styles.cardWrapper}>
        <Text fw={600} fz={14}>
          Номер карти
        </Text>
        <Flex gap={8} mb={"xl"}>
          <Input />
          <Input />
          <Input />
          <Input />
        </Flex>
        <Flex gap={"xl"}>
          <Input.Wrapper
            label="Термін дії"
            labelProps={{ fw: 600 }}
            style={{ flex: 1 }}
            // error="Input error"
          >
            <Input />
          </Input.Wrapper>
          <Input.Wrapper
            label="CVC/CVV"
            labelProps={{ fw: 600 }}
            style={{ flex: 1 }}
            // error="Input error"
          >
            <Input />
          </Input.Wrapper>
        </Flex>
      </div>
    </Box>
  );
};
