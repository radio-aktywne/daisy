import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { TasksHeaderWidget } from "../../../../client/core/components/tasks-header-widget";
import { EmptyTaskWidget } from "../../../../isomorphic/core/components/empty-task-widget";

export async function TasksPageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  return (
    <>
      <TasksHeaderWidget />
      <EmptyTaskWidget />
    </>
  );
}
