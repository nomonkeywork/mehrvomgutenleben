"use client";

import { Button, useDocumentDrawer, useField, useListDrawer } from "@payloadcms/ui";

/** Under an image that is already set: upload a new photo or pick another one. Payload's upload field only offers
 *  this while the field is empty, so replacing a photo would otherwise mean removing it first. */
export function ImageActions({ path }: { path: string }) {
  const { value, setValue, readOnly } = useField<number | string | null>({ path });
  const [CreateDrawer, , { openDrawer: openCreate, closeDrawer: closeCreate }] = useDocumentDrawer({ collectionSlug: "media" });
  const [ListDrawer, , { openDrawer: openList, closeDrawer: closeList }] = useListDrawer({ collectionSlugs: ["media"] });
  if (!value || readOnly) return null;
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
      <Button buttonStyle="pill" size="small" margin={false} onClick={openCreate}>
        Neues Foto hochladen
      </Button>
      <Button buttonStyle="pill" size="small" margin={false} onClick={openList}>
        Anderes Foto wählen
      </Button>
      <CreateDrawer
        onSave={({ doc }) => {
          setValue(doc.id);
          closeCreate();
        }}
      />
      <ListDrawer
        onSelect={({ doc }) => {
          setValue(doc.id);
          closeList();
        }}
      />
    </div>
  );
}
