import type { ORPCOutputs } from "../../../../../../common/orpc/types/inferred";

export type StatusLabelInput = {
  status: keyof ORPCOutputs["core"]["listTasks"];
};
