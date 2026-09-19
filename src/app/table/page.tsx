import Image from "next/image";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { getTable } from "@/lib/api/football-data";

export default async function TablePage() {
  const table = await getTable();

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Premier League
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Table
        </h1>

        <p className="mt-2 text-sm text-white/50">
          Current league standings.
        </p>
      </div>

      {table.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="w-12 text-white/40">
                  #
                </TableHead>

                <TableHead className="text-white/40">
                  Team
                </TableHead>

                <TableHead className="text-center text-white/40">
                  P
                </TableHead>

                <TableHead className="hidden text-center text-white/40 sm:table-cell">
                  W
                </TableHead>

                <TableHead className="hidden text-center text-white/40 sm:table-cell">
                  D
                </TableHead>

                <TableHead className="hidden text-center text-white/40 sm:table-cell">
                  L
                </TableHead>

                <TableHead className="hidden text-center text-white/40 md:table-cell">
                  GD
                </TableHead>

                <TableHead className="text-center text-white/40">
                  Pts
                </TableHead>

                <TableHead className="hidden text-white/40 lg:table-cell">
                  Form
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {table.map((row) => {
                const isArsenal =
                  row.team.tla === "ARS";

                return (
                  <TableRow
                    key={row.team.id}
                    className={
                      isArsenal
                        ? "border-white/10 bg-red-500/10 hover:bg-red-500/15"
                        : "border-white/10 hover:bg-white/[0.03]"
                    }
                  >
                    <TableCell className="font-semibold">
                      {row.position}
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative h-8 w-8 shrink-0">
                          <Image
                            src={
                              row.team
                                .crestUrl
                            }
                            alt={`${row.team.name} crest`}
                            fill
                            className="object-contain"
                            sizes="32px"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {
                              row.team
                                .shortName
                            }
                          </p>

                          <p className="text-xs text-white/40">
                            {
                              row.team
                                .tla
                            }
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-center">
                      {row.played}
                    </TableCell>

                    <TableCell className="hidden text-center sm:table-cell">
                      {row.won}
                    </TableCell>

                    <TableCell className="hidden text-center sm:table-cell">
                      {row.draw}
                    </TableCell>

                    <TableCell className="hidden text-center sm:table-cell">
                      {row.lost}
                    </TableCell>

                    <TableCell className="hidden text-center md:table-cell">
                      {row.gd > 0
                        ? `+${row.gd}`
                        : row.gd}
                    </TableCell>

                    <TableCell className="text-center font-bold">
                      {row.points}
                    </TableCell>

                    <TableCell className="hidden lg:table-cell">
                      <div className="flex gap-1">
                        {row.form.map(
                          (
                            result,
                            index
                          ) => (
                            <span
                              key={`${row.team.id}-${index}`}
                              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-[10px] font-bold"
                            >
                              {result}
                            </span>
                          )
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
          <p className="font-medium">
            League standings are currently unavailable.
          </p>

          <p className="mt-2 text-sm text-white/40">
            Check back later for the latest Premier League table.
          </p>
        </div>
      )}
    </section>
  );
}