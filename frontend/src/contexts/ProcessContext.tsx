import React, { createContext, useContext, useState, useEffect } from 'react';
import { Process } from '@/types/project';
import { mockProcesses } from '@/data/mockData';

interface ProcessContextType {
  processes: Process[];
  addProcess: (process: Omit<Process, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProcess: (id: string, process: Partial<Process>) => void;
  updateProcessDiagram: (id: string, bpmnXml: string) => void;
  getProcessesByProject: (projectId: string) => Process[];
}

const ProcessContext = createContext<ProcessContextType | undefined>(undefined);
const PROCESSES_SEED_VERSION = '2026-06-process-workspace-v1';

export const ProcessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [processes, setProcesses] = useState<Process[]>([]);

  useEffect(() => {
    const seedVersion = localStorage.getItem('processesSeedVersion');
    const stored = localStorage.getItem('processes');
    if (stored && seedVersion === PROCESSES_SEED_VERSION) {
      setProcesses(JSON.parse(stored));
    } else {
      setProcesses(mockProcesses);
      localStorage.setItem('processes', JSON.stringify(mockProcesses));
      localStorage.setItem('processesSeedVersion', PROCESSES_SEED_VERSION);
    }
  }, []);

  const addProcess = (processData: Omit<Process, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProcess: Process = {
      ...processData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedProcesses = [...processes, newProcess];
    setProcesses(updatedProcesses);
    localStorage.setItem('processes', JSON.stringify(updatedProcesses));
  };

  const updateProcess = (id: string, updatedData: Partial<Process>) => {
    const updatedProcesses = processes.map(p => 
      p.id === id ? { ...p, ...updatedData, updatedAt: new Date() } : p
    );
    setProcesses(updatedProcesses);
    localStorage.setItem('processes', JSON.stringify(updatedProcesses));
  };

  const updateProcessDiagram = (id: string, bpmnXml: string) => {
    const updatedProcesses = processes.map(p => 
      p.id === id ? { ...p, bpmnDiagram: bpmnXml, updatedAt: new Date() } : p
    );
    setProcesses(updatedProcesses);
    localStorage.setItem('processes', JSON.stringify(updatedProcesses));
  };

  const getProcessesByProject = (projectId: string) => {
    return processes.filter(p => p.projectId === projectId);
  };

  return (
    <ProcessContext.Provider value={{ 
      processes, 
      addProcess, 
      updateProcess, 
      updateProcessDiagram,
      getProcessesByProject 
    }}>
      {children}
    </ProcessContext.Provider>
  );
};

export const useProcesses = () => {
  const context = useContext(ProcessContext);
  if (!context) {
    throw new Error('useProcesses must be used within a ProcessProvider');
  }
  return context;
};
