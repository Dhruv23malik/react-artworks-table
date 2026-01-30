import { useEffect, useRef, useState } from "react";
import { fetchArtworks } from "../api/artworksApi";
import type { Artwork } from "../models/artwork";
import ArtworksTable from "../components/ArtworksTable";
import RowSelectionOverlay from "../components/RowSelectionOverlay";
import { Button } from "primereact/button";
import { OverlayPanel } from "primereact/overlaypanel";

const ArtworksPage = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [rows, setRows] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [selectionLimit, setSelectionLimit] = useState<number | null>(null);

  const overlayRef = useRef<OverlayPanel>(null);

  useEffect(() => {
    const loadArtworks = async () => {
      try {
        setLoading(true);
        const response = await fetchArtworks(page, rows);
        setArtworks(response.data);
        setTotalRecords(response.pagination.total);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadArtworks();
  }, [page, rows]);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Art Institute of Chicago</h1>

      <Button
        label="Custom Select Rows"
        onClick={(e) => overlayRef.current?.toggle(e)}
        style={{ marginBottom: "1rem" }}
      />

      <RowSelectionOverlay
        overlayRef={overlayRef}
        onApply={(count) => {
          setSelectionLimit(count);
          setSelectedIds(new Set());
        }}
      />

      <ArtworksTable
        artworks={artworks}
        loading={loading}
        page={page}
        rows={rows}
        totalRecords={totalRecords}
        selectedIds={selectedIds}
        selectionLimit={selectionLimit}
        onSelectionChange={(ids) => {
          setSelectionLimit(null);
          setSelectedIds(ids);
        }}
        onPageChange={(p, r) => {
          setPage(p);
          setRows(r);
        }}
      />
    </div>
  );
};

export default ArtworksPage;
