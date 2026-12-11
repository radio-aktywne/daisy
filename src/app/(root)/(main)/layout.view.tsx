import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

import type { LayoutViewInput } from "../../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { LoadingWidget } from "../../../common/core/components/generic/loading-widget";
import { MainLayout } from "../../../common/core/components/generic/main-layout";
import { Page } from "../../../common/core/components/generic/page";
import { TaskListWidget } from "../../../isomorphic/core/components/task-list-widget";
import { orpcServerSideQueryClient } from "../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../server/query/lib/get-query-client";

export async function MainLayoutView({
  children,
}: LayoutViewInput<typeof Schemas.Path, Keys.Slots>) {
  const { queryClient } = getQueryClient();

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.listTasks.queryOptions(),
  );

  return (
    <MainLayout>
      <Suspense fallback={<LoadingWidget color="ra-green" />}>
        <Page columns="1fr 1fr">
          <HydrationBoundary state={dehydrate(queryClient)}>
            <TaskListWidget />
          </HydrationBoundary>
          {children}
        </Page>
      </Suspense>
    </MainLayout>
  );
}
