import { msg } from "@lingui/core/macro";
import {
  ColorSwatch,
  getThemeColor,
  Group,
  Text,
  useMantineTheme,
} from "@mantine/core";

import type { StatusLabelInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";

export function StatusLabel({ status }: StatusLabelInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const color = {
    cancelled: "ra-orange",
    completed: "ra-green",
    failed: "ra-red",
    queued: null,
    running: "ra-blue",
    sleeping: null,
    waiting: null,
  }[status];

  return (
    <Group component="span" gap="xs" wrap="nowrap">
      <ColorSwatch
        color={color ? getThemeColor(color, theme) : "transparent"}
        withShadow={color === null}
      />
      <Text component="span" inherit={true} lineClamp={1}>
        {localization.localize(
          {
            cancelled: msg({ message: "Cancelled" }),
            completed: msg({ message: "Completed" }),
            failed: msg({ message: "Failed" }),
            queued: msg({ message: "Queued" }),
            running: msg({ message: "Running" }),
            sleeping: msg({ message: "Sleeping" }),
            waiting: msg({ message: "Waiting" }),
          }[status],
        )}
      </Text>
    </Group>
  );
}
