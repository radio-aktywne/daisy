import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { EmptyTaskWidget } from "../../../../isomorphic/core/components/empty-task-widget";
import { TasksHeaderWidget } from "../../../../isomorphic/core/components/tasks-header-widget";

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
