"use client";

import { msg } from "@lingui/core/macro";
import { CodeHighlight } from "@mantine/code-highlight";
import { Button } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { useCallback } from "react";

import type { TaskWidgetInput } from "./types";

import { isOrpcDefinedError } from "../../../../common/orpc/lib/is-orpc-defined-error";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { useNotifications } from "../../../../isomorphic/notifications/hooks/use-notifications";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import classes from "./styles.module.css";

export function TaskWidget({ id }: TaskWidgetInput) {
  const { localization } = useLocalization();
  const { notifications } = useNotifications();

  const getTaskQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.getTask.queryOptions({
      input: { id: id },
    }),
  );

  if (
    isOrpcDefinedError(getTaskQuery.error) &&
    getTaskQuery.error.code === "NOT_FOUND"
  )
    notFound();

  const cancelTaskMutation = useMutation(
    orpcClientSideQueryClient.core.cancelTask.mutationOptions({
      meta: {
        awaits: [
          orpcClientSideQueryClient.core.getTask.key({ input: { id: id } }),
        ],
      },
    }),
  );

  const handleCancel = useCallback(async () => {
    try {
      await cancelTaskMutation.mutateAsync({ id: id });
    } catch {
      notifications.error({
        message: msg({ message: "An unexpected error occurred" }),
      });
      return;
    }

    notifications.success({ message: msg({ message: "Task cancelled" }) });
  }, [
    cancelTaskMutation.mutateAsync,
    id,
    notifications.error,
    notifications.success,
  ]);

  const task = getTaskQuery.data;

  const status = localization.localize(
    {
      cancelled: msg({ message: "Cancelled" }),
      completed: msg({ message: "Completed" }),
      failed: msg({ message: "Failed" }),
      queued: msg({ message: "Queued" }),
      running: msg({ message: "Running" }),
      sleeping: msg({ message: "Sleeping" }),
      waiting: msg({ message: "Waiting" }),
    }[task.status],
  );

  return (
    <Panel
      actions={
        ["running", "waiting"].includes(task.status) && (
          <Button
            loading={cancelTaskMutation.isPending}
            onClick={handleCancel}
            variant="outline"
          >
            {localization.localize(msg({ message: "Cancel" }))}
          </Button>
        )
      }
      color="ra-green"
      title={localization.localize(msg({ message: `Details · ${status}` }))}
    >
      <CodeHighlight
        classNames={{ codeHighlight: classes.highlight }}
        code={JSON.stringify(task, null, 2)}
        language="json"
        m="md"
        withCopyButton={false}
      />
    </Panel>
  );
}
