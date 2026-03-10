import {
  Box,
  Flex,
  Text,
  Badge,
  NativeSelect,
  IconButton,
} from "@chakra-ui/react";
import { MdDelete } from "react-icons/md";
import type { Task } from "../types/task";
import { colors } from "../theme";

interface Props {
  task: Task;
  onStatusChange: (id: string, status: Task["status"]) => void;
  onDelete: (id: string) => void;
}

const priorityStyles: Record<string, { bg: string; color: string }> = {
  low: { bg: "#fef3e2", color: colors.secondary },
  medium: { bg: "#fde8d0", color: colors.primary },
  high: { bg: "#fce0d8", color: colors.accent },
};

const statusColor: Record<string, string> = {
  todo: "gray",
  "in-progress": "orange",
  done: "green",
};

export default function TaskCard({ task, onStatusChange, onDelete }: Props) {
  return (
    <Box
      bg="white"
      p={3}
      rounded="lg"
      shadow="sm"
      border="1px solid"
      borderColor="gray.200"
      display="flex"
      flexDir="column"
      gap={2}
      fontSize="sm"
      _hover={{
        shadow: "md",
        borderColor: colors.secondary,
        transition: "0.2s",
      }}
    >
      <Flex justify="space-between" align="start">
        <Text fontWeight="semibold" color={colors.dark} lineClamp={1}>
          {task.title}
        </Text>
        <IconButton
          aria-label="Delete task"
          size="xs"
          variant="ghost"
          color={colors.accent}
          _hover={{ bg: "#fce0d8" }}
          onClick={() => onDelete(task._id)}
        >
          <MdDelete />
        </IconButton>
      </Flex>

      <Box h="32px">
        {task.description && (
          <Text color="gray.500" fontSize="xs" lineClamp={2}>
            {task.description}
          </Text>
        )}
      </Box>

      <Flex align="center" gap={2}>
        <Box
          px={1.5}
          py={0.5}
          rounded="md"
          fontSize="2xs"
          fontWeight="600"
          bg={priorityStyles[task.priority].bg}
          color={priorityStyles[task.priority].color}
        >
          {task.priority}
        </Box>
        <Badge colorPalette={statusColor[task.status]} size="sm">
          {task.status}
        </Badge>
        <Text fontSize="2xs" color="gray.400" ml="auto">
          {new Date(task.createdAt).toLocaleDateString()}
        </Text>
      </Flex>

      <NativeSelect.Root size="xs">
        <NativeSelect.Field
          value={task.status}
          onChange={(e) =>
            onStatusChange(task._id, e.target.value as Task["status"])
          }
          borderColor="gray.300"
          fontSize="xs"
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>
    </Box>
  );
}
