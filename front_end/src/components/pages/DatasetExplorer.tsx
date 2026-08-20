import React, { useState, useMemo } from 'react';
import {
  Database,
  Search,
  ArrowUpDown,
  Download,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Check,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PostRecord } from '../../types/dataset';
import { SectionHeader } from '../common/SectionHeader';

export const DatasetExplorer: React.FC = () => {
  const { filteredPosts, posts } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof PostRecord>('viral_score');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [showColManager, setShowColManager] = useState(false);

  // Column definitions
  const allColumns: { key: keyof PostRecord; label: string; visible: boolean; isNum?: boolean }[] = [
    { key: 'video_id', label: 'ID', visible: true },
    { key: 'topic', label: 'Topic', visible: true },
    { key: 'subtopic', label: 'Subtopic', visible: true },
    { key: 'content_format', label: 'Format', visible: true },
    { key: 'hook_type', label: 'Hook', visible: true },
    { key: 'cta_type', label: 'CTA', visible: true },
    { key: 'posting_period', label: 'Window', visible: true },
    { key: 'video_length_seconds', label: 'Length (s)', visible: true, isNum: true },
    { key: 'views', label: 'Views', visible: true, isNum: true },
    { key: 'likes', label: 'Likes', visible: true, isNum: true },
    { key: 'comments_count', label: 'Comments', visible: true, isNum: true },
    { key: 'shares', label: 'Shares', visible: true, isNum: true },
    { key: 'saves', label: 'Saves', visible: true, isNum: true },
    { key: 'engagement_rate', label: 'Eng %', visible: true, isNum: true },
    { key: 'retention_rate', label: 'Ret %', visible: true, isNum: true },
    { key: 'relatability_score', label: 'Relatability', visible: true, isNum: true },
    { key: 'viral_score', label: 'Viral Score', visible: true, isNum: true },
    { key: 'high_performer', label: 'High Perf', visible: true, isNum: true },
  ];

  const [visibleColumns, setVisibleColumns] = useState<string[]>(
    allColumns.filter(c => c.visible).map(c => String(c.key))
  );

  const toggleColumn = (key: string) => {
    setVisibleColumns(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  // Filter and Sort dataset
  const processedData = useMemo(() => {
    let list = [...filteredPosts];

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        p =>
          (p.video_id && p.video_id.toLowerCase().includes(q)) ||
          (p.topic && p.topic.toLowerCase().includes(q)) ||
          (p.subtopic && p.subtopic.toLowerCase().includes(q)) ||
          (p.hook_type && p.hook_type.toLowerCase().includes(q)) ||
          (p.content_format && p.content_format.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (valA === valB) return 0;
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }
      return sortDirection === 'asc'
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });

    return list;
  }, [filteredPosts, searchTerm, sortField, sortDirection]);

  // Pagination slice
  const totalPages = Math.ceil(processedData.length / rowsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return processedData.slice(start, start + rowsPerPage);
  }, [processedData, currentPage, rowsPerPage]);

  const handleSort = (key: keyof PostRecord) => {
    if (sortField === key) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(key);
      setSortDirection('desc');
    }
  };

  // Export to CSV
  const handleExportCsv = () => {
    if (processedData.length === 0) return;
    const headers = Object.keys(processedData[0]);
    const csvContent = [
      headers.join(','),
      ...processedData.map(row =>
        headers
          .map(h => {
            const val = row[h];
            if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
              return `"${val.replace(/"/g, '""')}"`;
            }
            return val;
          })
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `social_engagement_dataset_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader
        title="Interactive Dataset Explorer"
        subtitle="Task 4 & 7: Browse, search, sort, and export the cleaned social engagement logs with full 20+ feature schema."
        badge={`${processedData.length} records`}
        action={
          <button
            onClick={handleExportCsv}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
          >
            <Download className="w-3.5 h-3.5 text-brand-400" />
            <span>Export CSV</span>
          </button>
        }
      />

      {/* Control Bar: Search & Column Manager */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-lg">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID, topic, subtopic, or hook..."
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center space-x-3">
          {/* Rows per page */}
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <span>Rows:</span>
            <select
              value={rowsPerPage}
              onChange={e => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:outline-none"
            >
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          {/* Column Visibility Manager Toggle */}
          <button
            onClick={() => setShowColManager(!showColManager)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Columns</span>
          </button>
        </div>
      </div>

      {/* Column Manager Popup */}
      {showColManager && (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-3 text-xs animate-fade-in">
          <div className="font-bold text-white flex items-center justify-between">
            <span>Visible Table Columns</span>
            <span className="text-[11px] text-slate-400">{visibleColumns.length} active</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {allColumns.map(col => {
              const isVis = visibleColumns.includes(String(col.key));
              return (
                <button
                  key={col.key}
                  onClick={() => toggleColumn(String(col.key))}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg border text-xs transition ${
                    isVis
                      ? 'bg-brand-500/20 border-brand-500/40 text-brand-300 font-semibold'
                      : 'bg-slate-800/40 border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {isVis && <Check className="w-3 h-3 text-brand-400" />}
                  <span>{col.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Dataset Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-850 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                {allColumns
                  .filter(c => visibleColumns.includes(String(c.key)))
                  .map(col => (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className={`p-3 font-semibold cursor-pointer hover:text-white select-none transition ${
                        col.isNum ? 'text-right' : 'text-left'
                      }`}
                    >
                      <div className={`flex items-center space-x-1 ${col.isNum ? 'justify-end' : 'justify-start'}`}>
                        <span>{col.label}</span>
                        <ArrowUpDown className="w-3 h-3 opacity-60" />
                      </div>
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {paginatedData.map(row => (
                <tr key={row.video_id} className="hover:bg-slate-850/70 transition">
                  {allColumns
                    .filter(c => visibleColumns.includes(String(c.key)))
                    .map(col => {
                      const val = row[col.key];

                      if (col.key === 'high_performer') {
                        return (
                          <td key={col.key} className="p-3 text-right">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                val === 1
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {val === 1 ? 'High (1)' : 'Normal (0)'}
                            </span>
                          </td>
                        );
                      }

                      if (col.key === 'viral_score') {
                        return (
                          <td key={col.key} className="p-3 text-right">
                            <span
                              className={`font-bold ${
                                val >= 75
                                  ? 'text-purple-400'
                                  : val >= 55
                                  ? 'text-brand-400'
                                  : 'text-slate-300'
                              }`}
                            >
                              {val}
                            </span>
                          </td>
                        );
                      }

                      if (col.key === 'video_id') {
                        return (
                          <td key={col.key} className="p-3 text-left font-bold text-white">
                            {val}
                          </td>
                        );
                      }

                      return (
                        <td
                          key={col.key}
                          className={`p-3 text-slate-300 ${col.isNum ? 'text-right' : 'text-left font-sans'}`}
                        >
                          {typeof val === 'number' && val > 1000 ? val.toLocaleString() : String(val)}
                        </td>
                      );
                    })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-850 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="text-slate-400">
            Showing <strong className="text-white">{(currentPage - 1) * rowsPerPage + 1}</strong> to{' '}
            <strong className="text-white">
              {Math.min(currentPage * rowsPerPage, processedData.length)}
            </strong>{' '}
            of <strong className="text-white">{processedData.length}</strong> records
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-300 transition"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-slate-300 px-2">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-300 transition"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
