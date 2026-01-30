import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import type { Artwork } from "../models/artwork";

type Props = {
  artworks: Artwork[];
  loading: boolean;
  page: number;
  rows: number;
  totalRecords: number;
  selectedIds: Set<number>;
  selectionLimit: number | null;
  onSelectionChange: (ids: Set<number>) => void;
  onPageChange: (page: number, rows: number) => void;
};

const ArtworksTable = ({
  artworks,
  loading,
  page,
  rows,
  totalRecords,
  selectedIds,
  selectionLimit,
  onSelectionChange,
  onPageChange,
}: Props) => {
  const pageStartIndex = (page - 1) * rows;

  const selectedRows = artworks.filter((art, index) => {
    const globalIndex = pageStartIndex + index + 1;

    if (selectionLimit !== null) {
      return globalIndex <= selectionLimit;
    }

    return selectedIds.has(art.id);
  });

  return (
    <DataTable
      value={artworks}
      loading={loading}
      dataKey="id"
      paginator
      lazy
      rows={rows}
      totalRecords={totalRecords}
      first={(page - 1) * rows}
      onPage={(e: any) => onPageChange(e.page + 1, e.rows)}
      selection={selectedRows}
      onSelectionChange={(e) => {
        const newIds = new Set(selectedIds);

        artworks.forEach((row) => {
          const isSelected = e.value.some(
            (selected: Artwork) => selected.id === row.id
          );

          if (isSelected) newIds.add(row.id);
          else newIds.delete(row.id);
        });

        onSelectionChange(newIds);
      }}
      selectionMode="checkbox"
    >
      <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
      <Column field="title" header="Title" />
      <Column field="place_of_origin" header="Place of Origin" />
      <Column field="artist_display" header="Artist" />
      <Column field="inscriptions" header="Inscriptions" />
      <Column field="date_start" header="Start Year" />
      <Column field="date_end" header="End Year" />
    </DataTable>
  );
};

export default ArtworksTable;
