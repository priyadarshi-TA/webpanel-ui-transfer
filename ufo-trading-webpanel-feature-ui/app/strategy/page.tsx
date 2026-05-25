"use client"
import BaseLayout from "@/components/layout/BaseLayout"
import TablePagination from "@/components/shared/customPagination/CustomPagination";
import FullScreenLoader from "@/components/shared/loader/FullScreenLoader";
import StrategyTable from "@/components/strategy/StrategyTable";
import { Button } from "@/components/ui/button"
import { useGetStrategyQuery } from "@/rtk/endpoints/strategyApis";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from 'react'

const Strategy = () => {
  const navigate = useRouter();
  const [offset , setOffset] = useState(1);
  const [limit] = useState(30);
  const { data: strategyData, isLoading } = useGetStrategyQuery({offset, limit,});

  const strategyItems = strategyData?.items ?? [];
  const total = strategyData?.total ?? 0;
  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);
  
  return (
    <BaseLayout title="Strategy">
      {isLoading && <FullScreenLoader />}
      <div className="text-right mb-6">
        <Button onClick={() => navigate.push("/strategy/add-strategy-logic")}>Create Strategy</Button>
      </div>
      <StrategyTable 
        data={strategyItems ?? []}
        pageSize={limit}
        page={offset}
      />
      {strategyItems && strategyItems.length > 0 ?
        <TablePagination
          currentPage={offset}
          totalPages={totalPages}
          onPageChange={setOffset}
        />
      : null}
    </BaseLayout>
  )
}

export default Strategy