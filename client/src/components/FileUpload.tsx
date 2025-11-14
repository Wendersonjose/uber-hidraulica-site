import { useState, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";

export default function FileUpload() {
  const [files, setFiles] = useState<File[]>([]);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = trpc.files.upload.useMutation();
  const utils = trpc.useUtils();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Selecione um ficheiro para enviar");
      return;
    }

    for (const file of files) {
      try {
        const buffer = await file.arrayBuffer();
        await uploadMutation.mutateAsync({
          filename: file.name,
          fileData: Buffer.from(buffer),
          mimeType: file.type,
          description: description || undefined,
        });

        toast.success(`${file.name} enviado com sucesso!`);
      } catch (error) {
        toast.error(`Erro ao enviar ${file.name}`);
        console.error(error);
      }
    }

    setFiles([]);
    setDescription("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    await utils.files.list.invalidate();
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h3 className="text-lg font-semibold mb-4">Enviar Ficheiro</h3>

      <div className="space-y-4">
        {/* File Input */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => fileInputRef.current?.click()}>
          <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
          <p className="text-gray-600">Clique para selecionar ficheiros ou arraste aqui</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {/* Selected Files */}
        {files.length > 0 && (
          <div className="space-y-2">
            <p className="font-medium text-sm text-gray-700">Ficheiros selecionados:</p>
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                <span className="text-sm text-gray-700">{file.name}</span>
                <button
                  onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descrição do ficheiro (opcional)"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />

        {/* Upload Button */}
        <Button
          onClick={handleUpload}
          disabled={files.length === 0 || uploadMutation.isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          {uploadMutation.isPending ? "Enviando..." : "Enviar Ficheiro"}
        </Button>
      </div>
    </div>
  );
}
