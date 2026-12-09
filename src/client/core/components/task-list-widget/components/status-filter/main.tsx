import { msg } from "@lingui/core/macro";
import { MultiSelect, Pill } from "@mantine/core";

import type { StatusFilterInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { StatusLabel } from "../status-label";
import { constants } from "./constants";

export function StatusFilter({
  onStatusesChange,
  statuses,
}: StatusFilterInput) {
  const { localization } = useLocalization();

  const data = constants.statuses.map((status) => ({
    label: localization.localize(
      {
        cancelled: msg({ message: "Cancelled" }),
        completed: msg({ message: "Completed" }),
        failed: msg({ message: "Failed" }),
        queued: msg({ message: "Queued" }),
        running: msg({ message: "Running" }),
        sleeping: msg({ message: "Sleeping" }),
        waiting: msg({ message: "Waiting" }),
      }[status],
    ),
    value: status,
  }));

  return (
    <MultiSelect
      clearable={true}
      data={data}
      flex={1}
      onChange={(value) => onStatusesChange?.(value)}
      placeholder={
        statuses.length === 0
          ? localization.localize(msg({ message: "All statuses" }))
          : undefined
      }
      renderOption={({ option }) => <StatusLabel status={option.value} />}
      renderPill={({ onRemove, value }) =>
        value && (
          <Pill onRemove={onRemove} withRemoveButton={true}>
            <StatusLabel status={value} />
          </Pill>
        )
      }
      value={statuses}
    />
  );
}
