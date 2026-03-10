import { useEffect, useState, useCallback } from "react";
import {
  Box,
  SimpleGrid,
  Input,
  Flex,
  Text,
  Button,
  Spinner,
} from "@chakra-ui/react";
import type { Task } from "../types/task";
import { fetchTasks, updateTaskStatus, deleteTask } from "../api/taskApi";
import TaskCard from "./TaskCard";
import StatusFilter from "./StatusFilter";
import { colors } from "../theme";

interface Props {
  refreshKey: number;
}

export default function TaskList({ refreshKey }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const status = statusFilter === "all" ? undefined : statusFilter;
      const data = await fetchTasks(page, 10, status, search || undefined);
      setTasks(data.tasks);
      setTotalPages(data.totalPages);
    } catch {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, search, refreshKey]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleStatusChange = async (id: string, status: Task["status"]) => {
    try {
      await updateTaskStatus(id, status);
      loadTasks();
    } catch {
      setError("Failed to update task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch {
      setError("Failed to delete task");
    }
  };

  return (
    <Box>
      <Flex gap={3} mb={4} align="center">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by title..."
          size="sm"
          flex={1}
          borderColor="gray.300"
          _focus={{
            borderColor: colors.primary,
            boxShadow: `0 0 0 1px ${colors.primary}`,
          }}
        />
        <StatusFilter
          current={statusFilter}
          onChange={(s) => {
            setStatusFilter(s);
            setPage(1);
          }}
        />
      </Flex>

      {loading && (
        <Flex justify="center" py={8}>
          <Spinner size="lg" color={colors.primary} />
        </Flex>
      )}

      {error && (
        <Text color={colors.accent} mb={4} fontSize="sm">
          {error}
        </Text>
      )}

      {!loading && tasks.length === 0 && (
        <Text color="gray.400" textAlign="center" py={8}>
          No tasks found.
        </Text>
      )}

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={4}>
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        ))}
      </SimpleGrid>

      {totalPages > 1 && (
        <Flex gap={2} justify="center" pt={6}>
          <Button
            size="sm"
            bg={colors.secondary}
            color="white"
            _hover={{ opacity: 0.85 }}
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </Button>
          <Text alignSelf="center" fontSize="sm" color="gray.500">
            Page {page} of {totalPages}
          </Text>
          <Button
            size="sm"
            bg={colors.secondary}
            color="white"
            _hover={{ opacity: 0.85 }}
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </Flex>
      )}
    </Box>
  );
}
