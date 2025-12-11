import {
  Button,
  FileButton,
  Flex,
  Input,
} from "@mantine/core";

export const Form = () => {
  return (
    <Flex mt={"xl"} gap={"xl"} justify={"center"}>
      <div style={{ flex: 1 }}>
        <Flex gap={16}>
          <Input.Wrapper
            label="Імʼя"
            style={{ flex: 1 }}
            // error="Input error"
          >
            <Input />
          </Input.Wrapper>
          <Input.Wrapper
            label="Фамілія"
            style={{ flex: 1 }}
            // error="Input error"
          >
            <Input />
          </Input.Wrapper>
        </Flex>
        <Flex align={"end"}>
          <Input.Wrapper
            label="Назва компанії, організації"
            // error="Input error"
            mt={"sm"}
            style={{ flex: 1 }}
          >
            <Input />
          </Input.Wrapper>
          <FileButton onChange={() => {}} accept="image/png,image/jpeg">
            {(props) => (
              <Button variant="white" {...props}>
                + Логотип
              </Button>
            )}
          </FileButton>
        </Flex>
        <Input.Wrapper
          label="Email-адрес"
          // error="Input error"
          mt={"sm"}
        >
          <Input />
        </Input.Wrapper>
        <Input.Wrapper
          label="Номер телефону"
          // error="Input error"
          mt={"sm"}
        >
          <Input />
        </Input.Wrapper>
      </div>
      <div style={{ flex: 1 }}>
        <Input.Wrapper
          label="Країна"
          // error="Input error"
        >
          <Input />
        </Input.Wrapper>
        <Flex gap={"sm"} mt={"sm"} flex={1}>
          <Input.Wrapper
            label="Місто"
            // error="Input error"
            style={{ flex: 1 }}
          >
            <Input />
          </Input.Wrapper>
          <Input.Wrapper
            label="Штат, район"
            // error="Input error"
            style={{ flex: 1 }}
          >
            <Input />
          </Input.Wrapper>
        </Flex>

        <Input.Wrapper
          label="Адреса"
          // error="Input error"
          mt={"sm"}
        >
          <Input />
        </Input.Wrapper>
        <Input.Wrapper
          label="Поштовий індекс"
          // error="Input error"
          mt={"sm"}
        >
          <Input />
        </Input.Wrapper>
      </div>
    </Flex>
  );
};
