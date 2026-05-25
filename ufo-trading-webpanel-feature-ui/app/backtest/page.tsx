"use client";
import BacktestForm from "@/components/backtest/BacktestForm";
// import DrawdownChart from "@/components/backtest/DrawDownChart";
// import MetricsTable from "@/components/backtest/MetricsTables";
// import StatsCards from "@/components/backtest/StatsCards";
// import TradesTable from "@/components/backtest/TradesTable";
import BaseLayout from "@/components/layout/BaseLayout"
import FullScreenLoader from "@/components/shared/loader/FullScreenLoader";
import { useGetPortfolioQuery } from "@/rtk/endpoints/portfolioApis";
import { useGetStrategyQuery } from "@/rtk/endpoints/strategyApis";
import React from 'react'

const Backtest = () => {
  const { data: portfolioData, isLoading } = useGetPortfolioQuery({});
  const { data: entryStrategyData, isLoading: isEntryLoading } = useGetStrategyQuery({strategyType: "entry"});
  const { data: exitStrategyData, isLoading: isExitLoading } = useGetStrategyQuery({strategyType: "exit"});
  const portfolioItems = portfolioData?.items ?? [];
  const entryStrategies = entryStrategyData?.items ?? [];
const exitStrategies = exitStrategyData?.items ?? [];
  
  return (
    <BaseLayout title="Backtest">
      {isLoading || isEntryLoading || isExitLoading && <FullScreenLoader />}
      <BacktestForm 
      portfolioItems={portfolioItems}
      entryStrategies={entryStrategies}
      exitStrategies={exitStrategies}
      />
      {/* <StatsCards />
      <DrawdownChart />
      <div className="grid grid-cols-1 lg:grid-cols-2 auto-rows-fr gap-6 mb-6">
        <MetricsTable />
        <MetricsTable variant="trades" />
      </div>
      <TradesTable />
      <div className="flex gap-6">
        <Button variant={"success"} className="">Save Result</Button>
        <Button className="">Edit Backtest</Button>
        <Button className="ml-auto">Create New Backtest</Button>
      </div> */}
    </BaseLayout>
  );
}

export default Backtest