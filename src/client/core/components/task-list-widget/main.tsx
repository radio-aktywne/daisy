"use client";

import type { Entries } from "type-fest";

import { msg } from "@lingui/core/macro";
import { EmptyState, Table } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useCallback, useState } from "react";

import type { StatusFilterStatus } from "./components/status-filter";
import type { TaskListWidgetInput } from "./types";

import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { StatusFilter } from "./components/status-filter";
import { TaskItem } from "./components/task-item";

export function TaskListWidget({}: TaskListWidgetInput) {
  const [statuses, setStatuses] = useState<StatusFilterStatus[]>([]);

  const { id: selectedId } = useParams<{ id?: string }>();

  const { localization } = useLocalization();

  const listTasksQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listTasks.queryOptions(),
  );

  const handleStatusesChange = useCallback(
    (statuses: StatusFilterStatus[]) => {
      setStatuses(statuses);
      void listTasksQuery.refetch();
    },
    [listTasksQuery.refetch],
  );

  const tasks = (
    Object.entries(listTasksQuery.data) as Entries<typeof listTasksQuery.data>
  )
    .flatMap(([status, ids]) => ids.map((id) => ({ id: id, status: status })))
    .filter(({ status }) => statuses.length === 0 || statuses.includes(status));

  const count = tasks.length;

  return (
    <Panel
      color="ra-green"
      title={localization.localize(msg({ message: `Tasks · ${count}` }))}
      tools={
        <StatusFilter
          onStatusesChange={handleStatusesChange}
          statuses={statuses}
        />
      }
    >
      {count === 0 ? (
        <EmptyState
          description={
            statuses.length > 0
              ? localization.localize(
                  msg({ message: "No tasks match the filters" }),
                )
              : undefined
          }
          title={localization.localize(msg({ message: "No tasks" }))}
        />
      ) : (
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>
                {localization.localize(msg({ message: "Identifier" }))}
              </Table.Th>
              <Table.Th>
                {localization.localize(msg({ message: "Status" }))}
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {tasks.map(({ id, status }) => (
              <TaskItem
                id={id}
                key={id}
                selected={id === selectedId}
                status={status}
              />
            ))}
          </Table.Tbody>
        </Table>
      )}
    </Panel>
  );
}
