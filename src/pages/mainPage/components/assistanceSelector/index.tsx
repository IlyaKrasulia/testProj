import { useState } from "react";
import { SimpleGrid, UnstyledButton, Box, Flex, Text } from "@mantine/core";
import {
  IconHandStop,
  IconWallet,
  IconShirt,
  IconHeart,
} from "@tabler/icons-react";
import styles from "./main.module.css";
import { PayMethodButton } from "../payMethodButton";

import privatIcon from "../../../../assets/privat.png";
import mastercardIcon from "../../../../assets/mastercard.png";
import terminalIcon from "../../../../assets/atm.png";
import paypalIcon from "../../../../assets/paypal.svg.png";
import webmoneyIcon from "../../../../assets/webmoney.png";
import { CardInfo } from "../cardInfo";

const ASSISTANCE_TYPES = [
  { id: "todo", label: "Зробити", icon: IconHandStop },
  { id: "financial", label: "Фінансова допомога", icon: IconWallet },
  { id: "material", label: "Матеріальна допомога", icon: IconShirt },
  { id: "volunteering", label: "Волонтерство", icon: IconHeart },
];

const PAY_METHODS = [
  { value: "card", title: "Карта Visa/MaseterCard", icon: mastercardIcon },
  { value: "privat", title: "Приват24", icon: privatIcon },
  { value: "atm", title: "Термінали України", icon: terminalIcon },
  { value: "webmoney", title: "WebMoney", icon: webmoneyIcon },
  { value: "paypal", title: "PayPal", icon: paypalIcon },
];

export const AssistanceSelector = () => {
  const [activeType, setActiveType] = useState("financial");
  const [activePayMethod, setActivePayMethod] = useState("");

  const onChangeActivePayMethod = (value: string) => {
    setActivePayMethod(value);
  };

  console.log(activePayMethod);
  

  return (
    <Box className={styles.container}>
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 4 }}
        spacing="md"
        verticalSpacing="md"
      >
        {ASSISTANCE_TYPES.map((item) => {
          const isActive = activeType === item.id;

          return (
            <UnstyledButton
              key={item.id}
              onClick={() => setActiveType(item.id)}
              className={`${styles.card} ${isActive ? styles.active : ""}`}
            >
              <div className={styles.iconWrapper}>
                <item.icon
                  size={30}
                  color={isActive ? "#fff" : "#E5E7EB"}
                  stroke={2}
                />
              </div>

              <span className={styles.label}>{item.label}</span>
            </UnstyledButton>
          );
        })}
      </SimpleGrid>

      {activeType && (
        <Box mt={30} className={styles.methodContainer}>
          <Flex>
            <div style={{ flex: 1 }}>
              <Text mb={"sm"} fw={"600"} color="#c5c7ca">
                Спосіб оплати
              </Text>
              <Flex wrap={"wrap"} gap={16} flex={1}>
                {PAY_METHODS.map((item) => (
                  <PayMethodButton
                    icon={item.icon}
                    method={item.title}
                    onClick={() => onChangeActivePayMethod(item.value)}
                    isActive={activePayMethod === item.value}
                  />
                ))}
              </Flex>
            </div>
            <Flex justify={"end"}>
              <CardInfo />
            </Flex>
          </Flex>
        </Box>
      )}
    </Box>
  );
};
