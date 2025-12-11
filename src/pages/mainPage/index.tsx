import { Center, Container } from "@mantine/core";
import styles from "./main.module.css";
import { useState } from "react";
import { Tabs, Form, AssistanceSelector } from "./components";

export const MainPage = () => {
  const [value, setValue] = useState("physical");

  return (
    <Container size={1800}>
      <Center>
        <h1 className={styles.title}>Заповніть форму</h1>
      </Center>

      <Tabs value={value} onChangeValue={setValue} />

      <Form />

      <Center>
        <div>
          <h1 className={styles.title}>Види допомоги</h1>
          <p>Ви можете змінити вид допомоги</p>
        </div>
      </Center>

      <AssistanceSelector />
    </Container>
  );
};
