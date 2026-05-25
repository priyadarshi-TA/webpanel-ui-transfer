"use client"
import BaseLayout from "@/components/layout/BaseLayout"
import CreatePortfolioSheet from "@/components/portfolio/createPortfolioSheet"
import PortfolioTable from "@/components/portfolio/portfolioTable"
import TablePagination from "@/components/shared/customPagination/CustomPagination"
import FullScreenLoader from "@/components/shared/loader/FullScreenLoader"
import { Button } from "@/components/ui/button"
import { PortfolioItem } from "@/interface/portfolioInterface"
import { useGetPortfolioQuery } from "@/rtk/endpoints/portfolioApis"
import React, { useMemo, useState } from 'react'
import { toast } from "sonner"

const Portfolio = () => {
  const [open, setOpen] = useState(false);
  const [offset , setOffset] = useState(1);
  const [currentData , setCurrentData] = useState<PortfolioItem | null>();
  const [limit] = useState(30);
  const { data: portfolioData, isError, isLoading, refetch } = useGetPortfolioQuery({offset, limit,});
  const total = portfolioData?.total ?? 0;
  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);
  if (isError) return toast.error("Something went wrong");
  
  return (
    <BaseLayout title="Portfolio">
      {isLoading && <FullScreenLoader />}
      <div className="text-right mb-6">
        <Button onClick={() => {
          setOpen(true) 
          setCurrentData(null) 
        }}>Create Portfolio</Button>
      </div>

      <PortfolioTable 
        data={portfolioData?.items ?? []} 
        setCurrentData={setCurrentData}
        onOpenChange={setOpen} 
        pageSize={limit}
        page={offset}
      />
      {portfolioData?.items && portfolioData?.items.length > 0 ?
        <TablePagination
          currentPage={offset}
          totalPages={totalPages}
          onPageChange={setOffset}
        />
      : null}

      <CreatePortfolioSheet 
        open={open} 
        onOpenChange={setOpen} 
        updateData={() => refetch()} 
        data={currentData}
        setCurrentData={setCurrentData}
      />
    </BaseLayout>
  )
}

export default Portfolio