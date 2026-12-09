"use client";

import { msg } from "@lingui/core/macro";
import { EmptyState } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";

import type { EmptyTaskWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";

export function EmptyTaskWidget({}: EmptyTaskWidgetInput) {
  const { localization } = useLocalization();

  return (
    <Panel
      color="ra-green"
      title={localization.localize(msg({ message: "Details" }))}
    >
      <EmptyState
        description={localization.localize(
          msg({ message: "Select a task from the list" }),
        )}
        title={localization.localize(msg({ message: "No task selected" }))}
      />
    </Panel>
  );
}
