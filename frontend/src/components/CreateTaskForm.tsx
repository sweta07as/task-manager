import { useState } from "react";
import { z } from "zod";
import {
  Box,
  Button,
  Field,
  Heading,
  Input,
  NativeSelect,
  Textarea,
  Text,
} from "@chakra-ui/react";
import { createTask } from "../api/taskApi";
import { colors } from "../theme";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]),
});

interface Props {
  onCreated: () => void;
}

export default function CreateTaskForm({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = formSchema.safeParse({ title, description, priority });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      await createTask(result.data);
      setTitle("");
      setDescription("");
      setPriority("medium");
      onCreated();
    } catch {
      setErrors({ form: "Failed to create task" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      as="form"
      onSubmit={handleSubmit}
      bg="white"
      p={6}
      rounded="xl"
      shadow="sm"
      border="1px solid"
      borderColor="gray.200"
      w="full"
    >
      <Heading size="md" mb={4} color={colors.dark}>
        Create Task
      </Heading>

      <Field.Root invalid={!!errors.title} mb={4}>
        <Field.Label color="gray.600" fontSize="sm">
          Title *
        </Field.Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          borderColor="gray.300"
          _focus={{
            borderColor: colors.primary,
            boxShadow: `0 0 0 1px ${colors.primary}`,
          }}
        />
        {errors.title && (
          <Field.ErrorText color={colors.accent}>
            {errors.title}
          </Field.ErrorText>
        )}
      </Field.Root>

      <Field.Root mb={4}>
        <Field.Label color="gray.600" fontSize="sm">
          Description
        </Field.Label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
          rows={3}
          borderColor="gray.300"
          _focus={{
            borderColor: colors.primary,
            boxShadow: `0 0 0 1px ${colors.primary}`,
          }}
        />
      </Field.Root>

      <Field.Root mb={4}>
        <Field.Label color="gray.600" fontSize="sm">
          Priority
        </Field.Label>
        <NativeSelect.Root>
          <NativeSelect.Field
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "low" | "medium" | "high")
            }
            borderColor="gray.300"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </NativeSelect.Field>
        </NativeSelect.Root>
      </Field.Root>

      {errors.form && (
        <Text color={colors.accent} mb={4} fontSize="sm">
          {errors.form}
        </Text>
      )}

      <Button
        type="submit"
        bg={colors.primary}
        color="white"
        _hover={{ opacity: 0.85 }}
        loading={submitting}
        rounded="lg"
        px={6}
      >
        Create Task
      </Button>
    </Box>
  );
}
