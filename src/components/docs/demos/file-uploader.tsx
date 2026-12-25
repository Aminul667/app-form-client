"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppFileUploader from "@/components/app-form/fields/app-file-uploader";
import { Button } from "@/components/ui/button";

const schema = z.object({
  photos: z
    .array(z.instanceof(File))
    .min(1, "Add at least one photo")
    .max(4, "Add up to 4 photos"),
});

type FormValues = z.infer<typeof schema>;

export default function FileUploaderDemo() {
  const [files, setFiles] = useState<string[]>();

  return (
    <div className="mx-auto w-full max-w-md">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={(data) => setFiles(data.photos.map((f) => `${f.name} (${Math.round(f.size / 1024)} KB)`))}
        defaultValues={{ photos: [] }}
        className="space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppFileUploader
              name="photos"
              label="Photos"
              maxImages={4}
              maxFileSizeMB={5}
              control={control}
              errors={errors}
            />
            <Button type="submit" className="w-full">Upload</Button>
          </>
        )}
      </AppForm>
      {files && (
        <pre className="mt-6 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs text-zinc-100">
          {JSON.stringify({ photos: files }, null, 2)}
        </pre>
      )}
    </div>
  );
}
