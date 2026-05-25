"use client"
import BaseLayout from "@/components/layout/BaseLayout"
import ScreenerFilters from "@/components/screener/ScreenerFilters"
import ScreenerTable from "@/components/screener/ScreenerTable"
import TablePagination from "@/components/shared/customPagination/CustomPagination"
import FullScreenLoader from "@/components/shared/loader/FullScreenLoader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import MultiSelect, { Option } from "@/components/ui/multiselect"
import { ScreenerAsset } from "@/interface/screenerInterface"
import { useAddPortfolioFromScreenMutation, useGetPortfolioQuery } from "@/rtk/endpoints/portfolioApis"
import { useGetScreenerMutation } from "@/rtk/endpoints/screenerApis"
import { ScreenerPayload } from "@/rtk/types"
import { getErrorMessage } from "@/utils/helpers"
import { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from "sonner"

const Screener = () => {
  const [open, setOpen] = useState(false);
  const [offset , setOffset] = useState(1);
  const [limit] = useState(30);
  const [getData, { data, isLoading }] = useGetScreenerMutation();
  const { data: portfolioData} = useGetPortfolioQuery({});
  const [addToPortfolio, { isLoading:isLoadingPortfolio }] = useAddPortfolioFromScreenMutation();
  const [selectedAssets, setSelectedAssets] = useState<ScreenerAsset[]>([])
  const [selectedPortfolio, setSelectedPortfolio] = useState<Option[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const handleSelectionChange = useCallback(
    (assets: ScreenerAsset[]) => {
      setSelectedAssets(assets);
    },
    [] 
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);
  
  const portfolioOptions: Option[] = useMemo(() => {
  return (
    portfolioData?.items?.map((item) => ({
      label: item.name,
      value: String(item.id), 
    })) ?? []
  );
}, [portfolioData]);
    
  const [filters, setFilters] = useState<ScreenerPayload>({
    ticker_universe: "sp500",
  });

  const apiPayload = useMemo(() => {
    return {
      ...filters,
      search: debouncedSearch || undefined,
      page: offset,
      limit,
    };
  }, [filters, debouncedSearch, offset, limit]);
  
  const fetchData = async (payload = filters) => {

    try {
      await getData({...payload}).unwrap()
    } catch (err) {
      const message =
        getErrorMessage(err as FetchBaseQueryError) ||
        "Something went wrong";
        toast.error(message);
    }
  }
  const total = data?.total_results ?? 0;
  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);

  useEffect(() => {
    fetchData(apiPayload)
  }, [apiPayload])

  const handleApplyFilters = (payload: ScreenerPayload) => {
    setFilters(payload);
    setOffset(1);
  };

  const handleAddToPortfolio = async () => {
    if (selectedPortfolio.length === 0) {
      toast.error("Please select a portfolio");
      return;
    }

    const payload = {
      symbols: selectedAssets.map((asset) => asset.symbol),
    };

    try {
      await addToPortfolio({
        id: Number(selectedPortfolio[0].value),
        ...payload,
      }).unwrap();

      toast.success("Added successfully");
    } catch (err) {
      const message =
        getErrorMessage(err as FetchBaseQueryError) ||
        "Something went wrong";
      toast.error(message);
    }
  };

  return (
    <BaseLayout title="Screener">
      {(isLoading || isLoadingPortfolio) && <FullScreenLoader />}
      <div className="flex items-center justify-end gap-4 mb-6">
        {selectedAssets.length === 0 ?
        <>
          <div className=" w-60 rounded-3xl overflow-hidden transition-shadow max-[1179px]:w-72 ">
            <Input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOffset(1);
              }}
              className="w-full h-12 border rounded-3xl text-body-2 text-t-primary placeholder:text-t-secondary outline-none pr-2.5 bg-b-surface2 border-transparent max-lg:pr-12"
              hasWrapper
            />
          </div>
          <Button onClick={() => setOpen(true)}>Filters</Button>
        </>
        : 
        <>
          <div className=" w-60 rounded-3xl overflow-hidden transition-shadow max-[1179px]:w-72 ">
            <MultiSelect
              options={portfolioOptions}
              value={selectedPortfolio}
              onChange={(opts: Option[]) => {
                setSelectedPortfolio(opts.length ? [opts[opts.length - 1]] : []);
              }}
              placeholder="Select Portfolio"
            />
          </div>
          <Button onClick={handleAddToPortfolio}>Add to Portfolio</Button>
        </>
        }
      </div>
      <div className="space-y-6">
      <ScreenerFilters 
        open={open} 
        onOpenChange={setOpen} 
        onApply={handleApplyFilters}
        filters={filters}
      />
      <ScreenerTable 
        data={data?.assets ?? []} 
        onSelectionChange={handleSelectionChange}
        page={offset}
        pageSize={limit}
      />
      {data?.assets && data?.assets.length > 0 ?
        <TablePagination
          currentPage={offset}
          totalPages={totalPages}
          onPageChange={setOffset}
        />
      : null}
      </div>
    </BaseLayout>
  )
}
export default Screener