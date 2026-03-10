import { NativeSelect } from "@chakra-ui/react";
import { colors } from "../theme";

interface Props {
  current: string;
  onChange: (status: string) => void;
}

export default function StatusFilter({ current, onChange }: Props) {
  return (
    <NativeSelect.Root size="sm" width="180px">
      <NativeSelect.Field
        value={current}
        onChange={(e) => onChange(e.target.value)}
        bg={colors.dark}
        border="1px solid"
        borderColor="whiteAlpha.200"
        color="white"
      >
        <option value="all">All Statuses</option>
        <option value="todo">todo</option>
        <option value="in-progress">in-progress</option>
        <option value="done">done</option>
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  );
}
