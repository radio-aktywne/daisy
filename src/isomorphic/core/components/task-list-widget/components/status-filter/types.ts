import type { ORPCOutputs } from "../../../../../../common/orpc/types/inferred";

export type StatusFilterStatus = keyof ORPCOutputs["core"]["listTasks"];

export type StatusFilterInput = {
  onStatusesChange?: (statuses: StatusFilterStatus[]) => void;
  statuses: StatusFilterStatus[];
};
