'use client';

import * as React from 'react';
import Link from 'next/link';
import { ExternalLink, Download } from 'lucide-react';
import {
  AppTableFilter,
  AppTag,
  AppButton,
  type AppTableColumn,
  type AppFilterField,
  type AppActiveFilter,
} from '@/components/ui';
import { getAllSimulations } from '@/features/simulations/registry';
import { SimulationMeta } from '@/features/simulations/types';
import { useTranslation } from '@/i18n';

interface SimulationsViewProps {
  simulationStats?: Record<string, { runs: number; trials: number }>;
}

export function SimulationsView({ simulationStats = {} }: SimulationsViewProps) {
  const { locale } = useTranslation();
  const isEn = locale === 'en';
  const allSimulations = React.useMemo(() => getAllSimulations(locale), [locale]);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [sortColumn, setSortColumn] = React.useState<string>('title');
  const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc'>('asc');

  const categories = React.useMemo(() => {
    const set = new Set(allSimulations.map(s => s.category));
    return ['all', ...Array.from(set)];
  }, [allSimulations]);

  const handleExportSummary = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Slug,Title,Category,Status,Difficulty,TotalRuns,TotalTrials']
        .concat(
          allSimulations.map(sim => {
            const stats = simulationStats[sim.slug] || { runs: 0, trials: 0 };
            return `"${sim.slug}","${sim.title}","${sim.category}","${sim.status}","${sim.difficulty}",${stats.runs},${stats.trials}`;
          }),
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `wonderlab_simulations_summary_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSort = (columnKey: string) => {
    if (sortColumn === columnKey) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  const processedSimulations = React.useMemo(() => {
    let result = [...allSimulations];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        s => s.title.toLowerCase().includes(q) || s.slug.toLowerCase().includes(q),
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(s => s.category === selectedCategory);
    }

    result.sort((a, b) => {
      const statsA = simulationStats[a.slug] || { runs: 0, trials: 0 };
      const statsB = simulationStats[b.slug] || { runs: 0, trials: 0 };

      let valA: string | number = '';
      let valB: string | number = '';

      if (sortColumn === 'title') {
        valA = a.title.toLowerCase();
        valB = b.title.toLowerCase();
      } else if (sortColumn === 'runs') {
        valA = statsA.runs;
        valB = statsB.runs;
      } else if (sortColumn === 'trials') {
        valA = statsA.trials;
        valB = statsB.trials;
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [allSimulations, searchQuery, selectedCategory, sortColumn, sortDirection, simulationStats]);

  // Filters
  const filters: AppFilterField[] = [
    {
      id: 'category',
      value: selectedCategory,
      placeholder: isEn ? 'Filter by category' : 'Lọc theo chuyên mục',
      options: categories.map(cat => ({
        value: cat,
        label:
          cat === 'all'
            ? isEn
              ? 'All categories'
              : 'Tất cả chuyên mục'
            : cat.charAt(0).toUpperCase() + cat.slice(1),
      })),
      onChange: setSelectedCategory,
    },
  ];

  const activeFilters: AppActiveFilter[] = [];
  if (selectedCategory !== 'all') {
    activeFilters.push({
      id: 'category',
      label: isEn ? 'Category' : 'Chuyên mục',
      valueLabel: selectedCategory,
      onRemove: () => setSelectedCategory('all'),
    });
  }

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const columns: AppTableColumn<SimulationMeta>[] = [
    {
      key: 'title',
      header: isEn ? 'Simulation / Slug' : 'Mô hình / Slug',
      sortable: true,
      minWidth: 210,
      render: sim => (
        <div className="min-w-0">
          <div className="font-heading font-bold text-slate-900 text-sm leading-tight truncate">
            {sim.title}
          </div>
          <div className="font-mono text-xs text-blue-700 font-semibold mt-0.5 truncate">
            /{sim.slug}
          </div>
          <div className="text-xs text-slate-500 line-clamp-1 mt-0.5 font-sans break-words">
            {sim.summary}
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: isEn ? 'Category' : 'Chuyên mục',
      width: 115,
      render: sim => (
        <AppTag variant="default" size="sm" className="capitalize">
          {sim.category}
        </AppTag>
      ),
    },
    {
      key: 'difficulty',
      header: isEn ? 'Difficulty' : 'Độ khó',
      width: 105,
      render: sim => (
        <AppTag variant="outline" size="sm" className="font-mono uppercase font-semibold">
          {sim.difficulty}
        </AppTag>
      ),
    },
    {
      key: 'status',
      header: isEn ? 'Status' : 'Trạng thái',
      width: 145,
      align: 'center',
      render: sim => {
        const isActive = sim.status === 'active';
        return (
          <AppTag variant={isActive ? 'emerald' : 'amber'} dot size="sm">
            {isActive
              ? isEn
                ? 'Active'
                : 'Đang hoạt động'
              : isEn
                ? 'In Development'
                : 'Đang phát triển'}
          </AppTag>
        );
      },
    },
    {
      key: 'runs',
      header: isEn ? 'Runs' : 'Lượt chạy',
      width: 105,
      align: 'right',
      sortable: true,
      render: sim => {
        const stats = simulationStats[sim.slug] || { runs: 0, trials: 0 };
        return (
          <span className="font-mono font-bold text-slate-900 tabular-nums">
            {stats.runs.toLocaleString(isEn ? 'en-US' : 'vi-VN')}
          </span>
        );
      },
    },
    {
      key: 'trials',
      header: isEn ? 'Trials' : 'Mẫu thử',
      width: 120,
      align: 'right',
      sortable: true,
      render: sim => {
        const stats = simulationStats[sim.slug] || { runs: 0, trials: 0 };
        return (
          <span className="font-mono text-slate-600 tabular-nums">
            {stats.trials.toLocaleString(isEn ? 'en-US' : 'vi-VN')}
          </span>
        );
      },
    },
    {
      key: 'actions',
      header: isEn ? 'Action' : 'Thao tác',
      width: 130,
      align: 'center',
      render: sim => (
        <Link href={`/simulations/${sim.slug}`} target="_blank">
          <AppButton
            variant="outline"
            size="sm"
            className="text-xs h-7 px-2.5 text-blue-700 border-blue-200 hover:bg-blue-50 whitespace-nowrap"
            rightIcon={<ExternalLink className="h-3 w-3" />}
          >
            {isEn ? 'Open Lab' : 'Trải nghiệm'}
          </AppButton>
        </Link>
      ),
    },
  ];

  return (
    <AppTableFilter
      header={{
        badge: (
          <div className="flex items-center gap-2">
            <AppTag variant="blue" size="sm">
              {isEn ? 'LAB CATALOG MANAGER' : 'QUẢN LÝ DANH MỤC THÍ NGHIỆM'}
            </AppTag>
            <span className="text-xs font-mono text-slate-400">
              {allSimulations.length} {isEn ? 'mathematical models' : 'mô hình toán học'}
            </span>
          </div>
        ),
        title: isEn ? 'Laboratory Catalog & Telemetry' : 'Cài Đặt & Giám Sát Phòng Thí Nghiệm',
        description: isEn
          ? 'Monitor release status, inspect real user trial volume, and launch each simulation.'
          : 'Quản trị trạng thái phát hành, xem lưu lượng chạy thực tế và kiểm thử trực tiếp các mô phỏng.',
        actions: (
          <AppButton
            variant="outline"
            size="sm"
            onClick={handleExportSummary}
            className="text-xs font-semibold gap-1.5 border-slate-300 bg-white shadow-2xs shrink-0"
            leftIcon={<Download className="h-3.5 w-3.5" />}
          >
            {isEn ? 'Export CSV' : 'Xuất Báo cáo CSV'}
          </AppButton>
        ),
      }}
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder={isEn ? 'Search by title or slug...' : 'Tìm kiếm theo tiêu đề hoặc slug...'}
      filters={filters}
      activeFilters={activeFilters}
      onReset={handleResetFilters}
      columns={columns}
      data={processedSimulations}
      sortColumn={sortColumn}
      sortDirection={sortDirection}
      onSort={handleSort}
      clientSidePagination
      pageSize={20}
      pageSizeOptions={[10, 20, 50, 100]}
    />
  );
}
