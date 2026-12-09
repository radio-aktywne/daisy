import { Anchor, Table } from "@mantine/core";

import type { TaskItemInput } from "./types";

import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";
import { StatusLabel } from "../status-label";

export function TaskItem({ id, selected, status }: TaskItemInput) {
  return (
    <Table.Tr mod={{ selected: selected }}>
      <Table.Td>
        <Anchor
          component={LocalizedLink}
          ff="monospace"
          href={`/tasks/${id}`}
          inherit={true}
          lineClamp={1}
        >
          {id}
        </Anchor>
      </Table.Td>
      <Table.Td>
        <StatusLabel status={status} />
      </Table.Td>
    </Table.Tr>
  );
}
