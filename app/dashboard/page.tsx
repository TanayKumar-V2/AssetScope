import { auth } from "@/auth";
import { getEnrichedPortfolio } from "@/lib/services/portfolio-aggregator";
import { StatsCard } from "@/components/dashboard/stats-card";
import { PortfolioTable } from "@/components/dashboard/portfolio-table";
import { AddAssetModal } from "@/components/dashboard/add-asset-modal";
import { AllocationChart } from "@/components/dashboard/allocation-chart";
import { AuthButton } from "@/components/auth-button"; 

export default async function DashboardPage() {
  // 1. Check for the secure session
  const session = await auth();

  // 2. If no session, show a clean login screen
  if (!session?.user?.id) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-zinc-50 font-sans space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">AssetScope</h1>
          <p className="text-zinc-400">Your personal financial command center.</p>
        </div>
        <AuthButton />
      </div>
    );
  }

  // 3. If session exists, fetch THEIR data using their real ID
  const data = await getEnrichedPortfolio(session.user.id);
  const { summary, assets } = data;

  return (
    <div className="min-h-screen p-8 bg-zinc-950 text-zinc-50 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section (Updated Layout) */}
        <div className="flex w-full flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          
          {/* Left Side: Titles */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Portfolio Overview</h1>
            <p className="text-zinc-400 mt-1">Track your assets and market performance.</p>
          </div>
          
          {/* Right Side: Auth and Add Asset Button */}
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <AuthButton />
            <AddAssetModal />
          </div>

        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          <StatsCard 
            title="Total Balance" 
            value={summary.totalValue} 
          />
          <StatsCard 
            title="Total Profit/Loss" 
            value={summary.totalProfitOrLoss} 
            percentageChange={summary.totalPercentageChange} 
          />
          <StatsCard 
            title="Active Assets" 
            value={assets.length} 
            isCurrency={false} 
          />
        </div>

        {/* Data Table & Charts */}
        <div className="grid gap-4 md:grid-cols-7 mt-8">
          <div className="col-span-4 min-h-[400px]">
            <PortfolioTable assets={assets} />
          </div>
          <div className="col-span-3 min-h-[400px]">
            <AllocationChart assets={assets} />
          </div>
        </div>

      </div>
    </div>
  );
}