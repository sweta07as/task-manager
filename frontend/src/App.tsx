import { useState } from "react";
import { Box, Container, Heading, Text, VStack } from "@chakra-ui/react";
import CreateTaskForm from "./components/CreateTaskForm";
import TaskList from "./components/TaskList";
import { colors } from "./theme";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Box minH="100vh" bg={colors.background}>
      <Box bg={colors.dark} py={4} mb={8}>
        <Container maxW="5xl">
          <Heading
            size="2xl"
            color="white"
            fontWeight="700"
            letterSpacing="-0.5px"
          >
            Task Manager
          </Heading>
          <Text color="whiteAlpha.700" fontSize="sm" mt={1}>
            Organize, track, and manage your tasks efficiently
          </Text>
        </Container>
      </Box>
      <Container maxW="5xl" pb={12}>
        <VStack gap={8}>
          <CreateTaskForm onCreated={() => setRefreshKey((k) => k + 1)} />
          <Box w="full">
            <TaskList refreshKey={refreshKey} />
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
