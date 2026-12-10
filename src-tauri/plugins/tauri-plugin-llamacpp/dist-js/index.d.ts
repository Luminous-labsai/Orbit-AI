export declare const engineSlotsIdle: (...args: any[]) => Promise<boolean>
export declare const forceStopEngine: (...args: any[]) => Promise<void>
export declare const readGgufMetadata: (...args: any[]) => Promise<any>
export declare const findSessionByModel: (...args: any[]) => Promise<any>
export declare const getLlamacppDevices: (...args: any[]) => Promise<any[]>
export declare const getLlamacppDiagnostics: (...args: any[]) => Promise<any>
export declare const cancelDiagnostics: (...args: any[]) => Promise<void>
export declare const startDiagnostics: (...args: any[]) => Promise<void>
export declare const onDiagnosticsEvent: (...args: any[]) => () => void
export declare const getDiagnosticsReport: (...args: any[]) => Promise<any>
export declare const isEngineWorkInFlight: (...args: any[]) => Promise<boolean>
export declare const getLocalPropsExtension: (...args: any[]) => any
export declare const readCtxLen: (...args: any[]) => any
export declare const getLoadedModels: (...args: any[]) => Promise<any[]>
export declare const unloadLlamaModel: (...args: any[]) => Promise<void>
export declare const getEngineStatus: (...args: any[]) => Promise<any>
