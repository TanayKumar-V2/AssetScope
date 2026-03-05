"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addAsset } from "@/app/actions/portfolio";

export function AddAssetModal() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await addAsset(formData);
      
      if (result?.error) {
        setError(result.error);
      } else {
        setOpen(false); 
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200">
          <Plus className="w-4 h-4 mr-2" />
          Add Asset
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-50">
        <DialogHeader>
          <DialogTitle>Add New Asset</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Enter the ticker symbol and your purchase details to track it in your portfolio.
          </DialogDescription>
        </DialogHeader>
        
        <form action={onSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="symbol" className="text-zinc-300">Ticker Symbol</Label>
            <Input 
              id="symbol" 
              name="symbol" 
              placeholder="e.g., AAPL, TSLA, BTC" 
              required 
              className="bg-zinc-900 border-zinc-800 focus-visible:ring-zinc-700 uppercase"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-zinc-300">Quantity</Label>
            <Input 
              id="quantity" 
              name="quantity" 
              type="number" 
              step="any" 
              placeholder="0.00" 
              required 
              className="bg-zinc-900 border-zinc-800 focus-visible:ring-zinc-700"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="averageBuyPrice" className="text-zinc-300">Average Buy Price (USD)</Label>
            <Input 
              id="averageBuyPrice" 
              name="averageBuyPrice" 
              type="number" 
              step="any" 
              placeholder="0.00" 
              required 
              className="bg-zinc-900 border-zinc-800 focus-visible:ring-zinc-700"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="pt-4 flex justify-end">
            <Button 
              type="submit" 
              disabled={isPending}
              className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200 w-full sm:w-auto"
            >
              {isPending ? "Adding..." : "Save Asset"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}