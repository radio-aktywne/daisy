"use client";

import { msg } from "@lingui/core/macro";
import { Button } from "@mantine/core";
import { PageHeader } from "@radio-aktywne/ui";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { useCallback } from "react";

import type { TasksHeaderWidgetInput } from "./types";

import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { useNotifications } from "../../../../isomorphic/notifications/hooks/use-notifications";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";

export function TasksHeaderWidget({}: TasksHeaderWidgetInput) {
  const { localization } = useLocalization();
  const { notifications } = useNotifications();

  const listTasksQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listTasks.queryOptions(),
  );

  const cleanTasksMutation = useMutation(
    orpcClientSideQueryClient.core.cleanTasks.mutationOptions({
      meta: { awaits: [orpcClientSideQueryClient.core.listTasks.key()] },
    }),
  );

  const handleClean = useCallback(async () => {
    try {
      await cleanTasksMutation.mutateAsync({
        strategy: { parameters: {}, type: "all" },
      });
    } catch {
      notifications.error({
        message: msg({ message: "An unexpected error occurred" }),
      });
    }
  }, [cleanTasksMutation.mutateAsync, notifications.error]);

  const tasks = listTasksQuery.data;

  return (
    <PageHeader
      actions={
        <Button
          disabled={
            tasks.cancelled.length === 0 &&
            tasks.completed.length === 0 &&
            tasks.failed.length === 0
          }
          loading={cleanTasksMutation.isPending}
          onClick={handleClean}
          variant="outline"
        >
          {localization.localize(msg({ message: "Clean finished" }))}
        </Button>
      }
      title={localization.localize(msg({ message: "Tasks" }))}
    />
  );
}
