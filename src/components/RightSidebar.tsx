'use client';

import { weatherData, marketData, trendingStocks } from '@/data/articles';
import { MarketData, TrendingStock } from '@/types';

export default function RightSidebar() {
  return (
    <aside className="w-80 flex-shrink-0 hidden xl:block">
      <div className="sticky-sidebar space-y-6 py-6 pr-6">
        {/* Weather Module */}
        <WeatherWidget />

        {/* Market Outlook */}
        <MarketWidget />

        {/* Trending Companies */}
        <TrendingWidget />

        {/* Footer Links */}
        <FooterLinks />
      </div>
    </aside>
  );
}

function WeatherWidget() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{weatherData.icon}</span>
          <div>
            <div className="text-2xl font-semibold">{weatherData.temperature}°C</div>
            <div className="text-sm text-gray-500">{weatherData.location}</div>
          </div>
        </div>
        <div className="text-sm text-gray-500">{weatherData.condition}</div>
      </div>

      <div className="flex justify-between">
        {weatherData.forecast.map((day, index) => (
          <div key={index} className="text-center">
            <div className="text-xs text-gray-500 mb-1">{day.day}</div>
            <div className="text-lg mb-1">{day.icon}</div>
            <div className="text-xs">
              <span className="font-medium">{day.high}°</span>
              <span className="text-gray-400 ml-1">{day.low}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketWidget() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">市场前景</h3>
      <div className="space-y-3">
        {marketData.map((market) => (
          <MarketRow key={market.symbol} market={market} />
        ))}
      </div>
    </div>
  );
}

function MarketRow({ market }: { market: MarketData }) {
  const isPositive = market.change >= 0;

  return (
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-900">{market.name}</div>
        <div className="text-xs text-gray-500">{market.symbol}</div>
      </div>

      {/* Mini Chart */}
      <div className="w-16 h-6 mx-3">
        <MiniChart data={market.chartData} positive={isPositive} />
      </div>

      <div className="text-right">
        <div className="text-sm font-medium">
          {market.price.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
        <div className={`text-xs ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{market.changePercent.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}

function MiniChart({ data, positive }: { data: number[]; positive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 60;
    const y = 24 - ((value - min) / range) * 20;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width="64" height="24" viewBox="0 0 64 24">
      <polyline
        points={points}
        fill="none"
        stroke={positive ? '#16a34a' : '#dc2626'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrendingWidget() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">流行公司</h3>
      <div className="space-y-2">
        {trendingStocks.map((stock) => (
          <StockRow key={stock.symbol} stock={stock} />
        ))}
      </div>
    </div>
  );
}

function StockRow({ stock }: { stock: TrendingStock }) {
  const isPositive = stock.change >= 0;

  return (
    <div className="flex items-center justify-between py-1.5 hover:bg-gray-50 rounded-lg px-2 -mx-2 cursor-pointer transition-colors">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
          {stock.symbol.substring(0, 2)}
        </div>
        <div>
          <div className="text-sm font-medium text-gray-900">{stock.symbol}</div>
          <div className="text-xs text-gray-500">{stock.name}</div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-medium">${stock.price.toFixed(2)}</div>
        <div className={`text-xs ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="flex items-center justify-between text-xs text-gray-500 px-2">
      <button className="flex items-center gap-1 hover:text-gray-700 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
        中文
      </button>
      <button className="flex items-center gap-1 hover:text-gray-700 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        帮助
      </button>
    </div>
  );
}
