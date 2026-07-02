import { useEffect, useRef, useState, useCallback } from "react";
import BpmnModeler from "bpmn-js/lib/Modeler";
import "bpmn-js/dist/assets/diagram-js.css";
import "bpmn-js/dist/assets/bpmn-js.css";
import "bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css";
import { Button } from "@/components/ui/button";
import {
  Save,
  Download,
  Upload,
  ZoomIn,
  ZoomOut,
  Undo,
  Redo,
} from "lucide-react";
import { toast } from "sonner";

interface BpmnEditorProps {
  xml?: string;
  onSave?: (xml: string) => void;
  readOnly?: boolean;
}

const DEFAULT_DIAGRAM = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  id="Definitions_1"
  targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="StartEvent_1" name="Início">
    </bpmn:startEvent>
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1">
        <dc:Bounds x="180" y="160" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="186" y="203" width="24" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`;

export function BpmnEditor({ xml, onSave, readOnly = false }: BpmnEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modelerRef = useRef<BpmnModeler | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const modeler = new BpmnModeler({
      container: containerRef.current,
    });

    modelerRef.current = modeler;

    const diagramXml = xml || DEFAULT_DIAGRAM;

    modeler
      .importXML(diagramXml)
      .then(() => {
        setIsLoaded(true);
        const canvas = modeler.get("canvas") as any;
        canvas.zoom("fit-viewport");
      })
      .catch((err: Error) => {
        console.error("Error importing BPMN diagram:", err);
        toast.error("Erro ao carregar diagrama BPMN");
      });

    return () => {
      modeler.destroy();
    };
  }, [xml]);

  const handleSave = useCallback(async () => {
    if (!modelerRef.current) return;

    try {
      const { xml } = await modelerRef.current.saveXML({ format: true });
      if (xml && onSave) {
        onSave(xml);
        toast.success("Diagrama salvo com sucesso!");
      }
    } catch (err) {
      console.error("Error saving BPMN diagram:", err);
      toast.error("Erro ao salvar diagrama");
    }
  }, [onSave]);

  const handleExport = useCallback(async () => {
    if (!modelerRef.current) return;

    try {
      const { xml } = await modelerRef.current.saveXML({ format: true });
      if (xml) {
        const blob = new Blob([xml], { type: "application/xml" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "processo.bpmn";
        link.click();
        URL.revokeObjectURL(url);
        toast.success("Diagrama exportado!");
      }
    } catch (err) {
      console.error("Error exporting BPMN diagram:", err);
      toast.error("Erro ao exportar diagrama");
    }
  }, []);

  const handleImport = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".bpmn,.xml";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file || !modelerRef.current) return;

      const reader = new FileReader();
      reader.onload = async (event) => {
        const xml = event.target?.result as string;
        try {
          await modelerRef.current!.importXML(xml);
          const canvas = modelerRef.current!.get("canvas") as any;
          canvas.zoom("fit-viewport");
          toast.success("Diagrama importado com sucesso!");
        } catch (err) {
          console.error("Error importing BPMN file:", err);
          toast.error("Erro ao importar arquivo BPMN");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, []);

  const handleZoomIn = useCallback(() => {
    if (!modelerRef.current) return;
    const canvas = modelerRef.current.get("canvas") as any;
    canvas.zoom(canvas.zoom() * 1.2);
  }, []);

  const handleZoomOut = useCallback(() => {
    if (!modelerRef.current) return;
    const canvas = modelerRef.current.get("canvas") as any;
    canvas.zoom(canvas.zoom() / 1.2);
  }, []);

  const handleUndo = useCallback(() => {
    if (!modelerRef.current) return;
    const commandStack = modelerRef.current.get("commandStack") as any;
    commandStack.undo();
  }, []);

  const handleRedo = useCallback(() => {
    if (!modelerRef.current) return;
    const commandStack = modelerRef.current.get("commandStack") as any;
    commandStack.redo();
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-2 p-3 border-b border-border bg-card">
        {!readOnly && (
          <>
            <Button variant="outline" size="sm" onClick={handleSave}>
              <Save className="h-4 w-4 mr-1" />
              Salvar
            </Button>
            <Button variant="outline" size="sm" onClick={handleImport}>
              <Upload className="h-4 w-4 mr-1" />
              Importar
            </Button>
          </>
        )}
        <div className="h-4 w-px bg-border mx-2" />
        {!readOnly && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleUndo}
              title="Desfazer"
            >
              <Undo className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRedo}
              title="Refazer"
            >
              <Redo className="h-4 w-4" />
            </Button>
            <div className="h-4 w-px bg-border mx-2" />
          </>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleZoomIn}
          title="Aumentar Zoom"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleZoomOut}
          title="Diminuir Zoom"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="flex-1 bg-muted/30"
        style={{ minHeight: "500px" }}
      />

      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80">
          <div className="text-muted-foreground">Carregando editor...</div>
        </div>
      )}
    </div>
  );
}
