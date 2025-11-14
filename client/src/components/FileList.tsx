import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Download, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function FileList() {
  const { data: files, isLoading } = trpc.files.list.useQuery();
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const deleteMutation = trpc.files.delete.useMutation();
  const utils = trpc.useUtils();

  const handleDelete = async (fileId: number) => {
    try {
      await deleteMutation.mutateAsync({ fileId });
      toast.success("Ficheiro eliminado com sucesso!");
      await utils.files.list.invalidate();
    } catch (error) {
      toast.error("Erro ao eliminar ficheiro");
      console.error(error);
    }
  };

  const handleDownload = async (fileId: number, filename: string) => {
    try {
      setDownloadingId(fileId);
      const { data } = await trpc.files.getDownloadUrl.useQuery({ fileId });
      if (data?.url) {
        const a = document.createElement("a");
        a.href = data.url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        toast.success("Download iniciado!");
      }
    } catch (error) {
      toast.error("Erro ao descarregar ficheiro");
      console.error(error);
    } finally {
      setDownloadingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200 flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!files || files.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200 text-center">
        <p className="text-gray-500">Nenhum ficheiro enviado ainda</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold">Meus Ficheiros ({files.length})</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Nome</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Tipo</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Tamanho</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Data</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {files.map((file) => (
              <tr key={file.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{file.filename}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{file.mimeType || "Desconhecido"}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {file.fileSize ? `${(file.fileSize / 1024).toFixed(2)} KB` : "-"}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatDistanceToNow(new Date(file.createdAt), {
                    addSuffix: true,
                    locale: ptBR,
                  })}
                </td>
                <td className="px-6 py-4 text-sm space-x-2 flex">
                  <Button
                    onClick={() => handleDownload(file.id, file.filename)}
                    disabled={downloadingId === file.id}
                    size="sm"
                    variant="outline"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleDelete(file.id)}
                    disabled={deleteMutation.isPending}
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
