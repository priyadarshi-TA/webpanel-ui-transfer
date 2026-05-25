import { PortfolioItem } from "@/interface/portfolioInterface";
import { StrategyItem } from "@/rtk/types";

export type BacktestFormValues = {
  portfolio_id: number | "";
  strategy_id: number | "";

  entry_strategy_id: number | "";
  exit_strategy_id: number | "";

  initial_balance: number | "";

  start_date: string;
  end_date: string;

  timeframes: string[];

  optimization_techniques: string[];
  rebalancing: string[];
  constraints: string[];
};

export type BacktestFormProps = {
  portfolioItems: PortfolioItem[];
  entryStrategies: StrategyItem[]
  exitStrategies: StrategyItem[]
};
