import { Fragment, useMemo, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Download,
  FileSearch,
  Loader2,
  Receipt,
  Search,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { postRequest } from "@/Apis/Api";
import { useAuth } from "@/contexts/AuthContext";
import { canExportData } from "@/utils/companyAccess";
import { formatCurrency, formatDate, formatDateTime } from "@/utils/formatters";
import { cn } from "@/lib/utils";
import { SiteHeader } from "@/components/corporate/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PayrollTransaction {
  transaction_number: string | null;
  product: string | null;
  quantity: number | string | null;
  amount: number;
  created_at: string;
}

/** One employee on one machine. */
interface PayrollRow {
  name: string | null;
  mobile_number: string | null;
  card_number: string | null;
  registered: boolean;
  machine_code: string | number;
  machine_name: string | null;
  totalTransactions: number;
  totalQuantity: number;
  totalAmount: number;
  transactions: PayrollTransaction[];
}

interface PayrollResponse {
  statusCode: number;
  reportType: string;
  startDate: string;
  endDate: string;
  totalUsers: number;
  totalTransactions: number;
  totalAmount: number;
  data: PayrollRow[];
}

type SortKey = "name" | "totalTransactions" | "totalQuantity" | "totalAmount";
type Sort = { key: SortKey; direction: "asc" | "desc" };

const PAGE_SIZE = 25;

/** YYYY-MM-DD from local date parts (toISOString would shift the day in PKT). */
const toInputDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const buildPresets = () => {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  // Month in which the latest completed 25th–24th cycle ended
  const cycleEndMonth = today.getDate() > 24 ? m : m - 1;

  return [
    { label: "This month", start: new Date(y, m, 1), end: today },
    { label: "Last month", start: new Date(y, m - 1, 1), end: new Date(y, m, 0) },
    {
      label: "Last 25th – 24th cycle",
      start: new Date(y, cycleEndMonth - 1, 25),
      end: new Date(y, cycleEndMonth, 24),
    },
  ].map((p) => ({ label: p.label, start: toInputDate(p.start), end: toInputDate(p.end) }));
};

const rowKey = (row: PayrollRow) =>
  `${row.mobile_number || row.card_number}|${row.machine_code}`;

export default function PayrollReport() {
  const { state } = useAuth();
  const { user } = state;
  // View-only companies (e.g. Butterfly) see the report but can't export it
  const exportAllowed = canExportData(user);

  const machineCodes = useMemo(
    () =>
      Array.isArray(user?.machines)
        ? user.machines.map((m) => m.machine_code)
        : [],
    [user?.machines]
  );

  const presets = useMemo(buildPresets, []);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [report, setReport] = useState<PayrollResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort>({ key: "name", direction: "asc" });
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (machineCodes.length === 0) {
      setError("No machines are assigned to this account.");
      return;
    }
    if (!startDate || !endDate) {
      setError("Please select both a start date and an end date.");
      return;
    }
    if (endDate < startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    setLoading(true);
    setReport(null);
    setSearch("");
    setPage(1);
    setExpanded(new Set());
    try {
      const response = await postRequest<PayrollResponse>("/corporates/payrollReport", {
        machineCode: machineCodes,
        startDate,
        endDate,
      });
      setReport(response);
    } catch (err) {
      const message = axios.isAxiosError(err) ? err.response?.data?.error : undefined;
      setError(message || "Failed to fetch the payroll report. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = (report?.data ?? []).filter(
      (row) =>
        !term ||
        [row.name, row.mobile_number, row.card_number, row.machine_name, row.machine_code]
          .some((value) => String(value ?? "").toLowerCase().includes(term))
    );
    const direction = sort.direction === "asc" ? 1 : -1;
    return filtered.sort(
      (a, b) =>
        direction *
        (sort.key === "name"
          ? String(a.name ?? "").localeCompare(String(b.name ?? ""))
          : a[sort.key] - b[sort.key])
    );
  }, [report, search, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const sum = (key: "totalTransactions" | "totalQuantity" | "totalAmount") =>
    rows.reduce((total, row) => total + row[key], 0);

  const toggleSort = (key: SortKey) => {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === "asc" ? "desc" : "asc" }
        : { key, direction: key === "name" ? "asc" : "desc" }
    );
    setPage(1);
  };

  const toggleRow = (key: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  };

  // Exports the whole report, regardless of the on-screen search
  const exportToExcel = () => {
    if (!exportAllowed || !report) return;

    const wb = XLSX.utils.book_new();
    const person = (row: PayrollRow) => ({
      Name: row.name ?? "",
      "Mobile / Employee ID": row.mobile_number ?? "",
      "Card Number": row.card_number ?? "",
      "Machine Code": row.machine_code,
      "Machine Name": row.machine_name ?? "",
    });

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(
        report.data.map((row) => ({
          ...person(row),
          Registered: row.registered ? "Yes" : "No",
          Transactions: row.totalTransactions,
          Quantity: row.totalQuantity,
          "Amount (PKR)": row.totalAmount,
        }))
      ),
      "Payroll Summary"
    );

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(
        report.data.flatMap((row) =>
          row.transactions.map((txn) => ({
            ...person(row),
            "Transaction Number": txn.transaction_number ?? "",
            Product: txn.product ?? "",
            Quantity: Number(txn.quantity ?? 0),
            "Amount (PKR)": txn.amount,
            "Date & Time": formatDateTime(txn.created_at),
          }))
        )
      ),
      "Transactions"
    );

    XLSX.writeFile(wb, `payroll_${report.startDate}_to_${report.endDate}.xlsx`);
  };

  return (
    <div>
      <SiteHeader title="Payroll Report" />

      <div className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        {/* Period selection */}
        <Card className="gap-0 overflow-hidden py-0">
          <div className="flex items-center gap-3 bg-gradient-to-r from-teal-800 to-teal-600 px-4 py-5 text-white lg:px-6">
            <div className="rounded-lg bg-white/15 p-2.5">
              <Wallet className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Payroll Deductions</h2>
              <p className="text-sm text-teal-50">
                Employee card purchases for your payroll cycle. Both dates are included.
              </p>
            </div>
          </div>

          <CardContent className="space-y-4 p-4 lg:p-6">
            <form onSubmit={generate} className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="payroll-start">Start date</Label>
                <Input
                  id="payroll-start"
                  type="date"
                  value={startDate}
                  max={endDate || undefined}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="sm:w-48"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="payroll-end">End date</Label>
                <Input
                  id="payroll-end"
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="sm:w-48"
                />
              </div>
              <Button type="submit" disabled={loading} className="bg-teal-700 hover:bg-teal-800">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                {loading ? "Generating..." : "Generate Report"}
              </Button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-muted-foreground text-xs">Quick select:</span>
              {presets.map((preset) => {
                const active = startDate === preset.start && endDate === preset.end;
                return (
                  <Button
                    key={preset.label}
                    type="button"
                    size="sm"
                    variant="outline"
                    aria-pressed={active}
                    className={cn(
                      "h-7 rounded-full px-3 text-xs",
                      active && "border-teal-700 bg-teal-50 text-teal-800 hover:bg-teal-50 hover:text-teal-800"
                    )}
                    onClick={() => {
                      setStartDate(preset.start);
                      setEndDate(preset.end);
                      setError("");
                    }}
                  >
                    {preset.label}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {error && (
          <div
            role="alert"
            className="border-destructive/30 bg-destructive/10 text-destructive flex items-center gap-2 rounded-md border p-3 text-sm"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {loading && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }, (_, i) => (
                <Skeleton key={i} className="h-24 rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-80 rounded-xl" />
          </div>
        )}

        {!loading && !report && !error && (
          <EmptyState
            icon={CalendarRange}
            title="Choose your payroll period"
            description='Select a start and end date, then click "Generate Report".'
          />
        )}

        {report && report.data.length === 0 && (
          <EmptyState
            icon={FileSearch}
            title="No purchases found"
            description={`There are no card purchases between ${formatDate(report.startDate)} and ${formatDate(report.endDate)}.`}
          />
        )}

        {report && report.data.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-muted-foreground text-sm">
                Showing{" "}
                <span className="text-foreground font-medium">
                  {formatDate(report.startDate)} – {formatDate(report.endDate)}
                </span>
              </p>
              {exportAllowed && (
                <Button onClick={exportToExcel} className="bg-green-600 hover:bg-green-700">
                  <Download className="h-4 w-4" />
                  Export to Excel
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon={Wallet}
                label="Total to deduct"
                value={formatCurrency(report.totalAmount)}
                tone="bg-teal-100 text-teal-700"
              />
              <StatCard
                icon={Users}
                label="Employees"
                value={report.totalUsers.toLocaleString()}
                tone="bg-blue-100 text-blue-700"
              />
              <StatCard
                icon={Receipt}
                label="Transactions"
                value={report.totalTransactions.toLocaleString()}
                tone="bg-violet-100 text-violet-700"
              />
              <StatCard
                icon={TrendingUp}
                label="Average per employee"
                value={formatCurrency(report.totalUsers ? report.totalAmount / report.totalUsers : 0)}
                tone="bg-amber-100 text-amber-700"
              />
            </div>

            <Card className="gap-0 py-0">
              <CardHeader className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base">Employee breakdown</CardTitle>
                <div className="relative w-full sm:w-72">
                  <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                  <Input
                    aria-label="Search employees"
                    placeholder="Search name, number, card, machine"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    className="pl-9"
                  />
                </div>
              </CardHeader>

              <CardContent className="overflow-x-auto px-0">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="w-10" />
                      <SortableHead label="Employee" sortKey="name" sort={sort} onSort={toggleSort} />
                      <TableHead>Mobile / Employee ID</TableHead>
                      <TableHead>Machine</TableHead>
                      <SortableHead label="Transactions" sortKey="totalTransactions" sort={sort} onSort={toggleSort} alignRight />
                      <SortableHead label="Quantity" sortKey="totalQuantity" sort={sort} onSort={toggleSort} alignRight />
                      <SortableHead label="Amount" sortKey="totalAmount" sort={sort} onSort={toggleSort} alignRight />
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {pageRows.map((row) => {
                      const key = rowKey(row);
                      const open = expanded.has(key);
                      return (
                        <Fragment key={key}>
                          <TableRow className="cursor-pointer" onClick={() => toggleRow(key)}>
                            <TableCell>
                              <button
                                type="button"
                                aria-expanded={open}
                                aria-label={`${open ? "Hide" : "Show"} transactions for ${row.name || row.mobile_number || row.card_number}`}
                                className="hover:bg-muted rounded p-1"
                              >
                                <ChevronRight className={cn("h-4 w-4 transition-transform", open && "rotate-90")} />
                              </button>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{row.name || "Unknown"}</span>
                                {!row.registered && (
                                  <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-700">
                                    Not registered
                                  </Badge>
                                )}
                              </div>
                              {row.card_number && (
                                <p className="text-muted-foreground text-xs">Card {row.card_number}</p>
                              )}
                            </TableCell>
                            <TableCell>{row.mobile_number || "—"}</TableCell>
                            <TableCell>
                              <p>{row.machine_name || "—"}</p>
                              <p className="text-muted-foreground text-xs">Code {row.machine_code}</p>
                            </TableCell>
                            <TableCell className="text-right tabular-nums">{row.totalTransactions}</TableCell>
                            <TableCell className="text-right tabular-nums">{row.totalQuantity}</TableCell>
                            <TableCell className="text-right font-semibold tabular-nums">
                              {formatCurrency(row.totalAmount)}
                            </TableCell>
                          </TableRow>

                          {open && (
                            <TableRow className="bg-muted/30 hover:bg-muted/30">
                              <TableCell />
                              <TableCell colSpan={6} className="py-3">
                                <TransactionList transactions={row.transactions} />
                              </TableCell>
                            </TableRow>
                          )}
                        </Fragment>
                      );
                    })}

                    {rows.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-muted-foreground py-10 text-center">
                          No employee matches "{search}".
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>

                  {rows.length > 0 && (
                    <TableFooter>
                      <TableRow>
                        <TableCell />
                        <TableCell colSpan={3} className="font-semibold">
                          {search.trim() ? "Total (search results)" : "Total"}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {sum("totalTransactions")}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {sum("totalQuantity")}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {formatCurrency(sum("totalAmount"))}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  )}
                </Table>
              </CardContent>

              {rows.length > PAGE_SIZE && (
                <div className="flex items-center justify-between border-t p-4">
                  <p className="text-muted-foreground text-sm">
                    {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, rows.length)} of {rows.length}
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <Card className="py-4">
      <CardContent className="flex items-center gap-4 px-4">
        <div className={cn("rounded-lg p-3", tone)}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-muted-foreground text-sm">{label}</p>
          <p className="truncate text-2xl font-bold tabular-nums">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function SortableHead({
  label,
  sortKey,
  sort,
  onSort,
  alignRight,
}: {
  label: string;
  sortKey: SortKey;
  sort: Sort;
  onSort: (key: SortKey) => void;
  alignRight?: boolean;
}) {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.direction === "asc" ? ArrowUp : ArrowDown;

  return (
    <TableHead
      aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : "none"}
      className={cn(alignRight && "text-right")}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="hover:text-foreground inline-flex items-center gap-1"
      >
        {label}
        <Icon className={cn("h-3.5 w-3.5", !active && "opacity-40")} />
      </button>
    </TableHead>
  );
}

function TransactionList({ transactions }: { transactions: PayrollTransaction[] }) {
  return (
    <div className="bg-background overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date &amp; time</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Transaction number</TableHead>
            <TableHead className="text-right">Quantity</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((txn, index) => (
            <TableRow key={txn.transaction_number ?? index}>
              <TableCell>{formatDateTime(txn.created_at)}</TableCell>
              <TableCell>{txn.product || "—"}</TableCell>
              <TableCell className="text-muted-foreground font-mono text-xs">
                {txn.transaction_number || "—"}
              </TableCell>
              <TableCell className="text-right tabular-nums">{txn.quantity ?? "—"}</TableCell>
              <TableCell className="text-right tabular-nums">{formatCurrency(txn.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed px-4 py-16 text-center">
      <div className="bg-muted rounded-full p-4">
        <Icon className="text-muted-foreground h-7 w-7" />
      </div>
      <p className="font-medium">{title}</p>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}
