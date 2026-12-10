export const engineSlotsIdle = async () => true
export const forceStopEngine = async () => undefined
export const readGgufMetadata = async () => ({})
export const findSessionByModel = async () => null
export const getLlamacppDevices = async () => []
export const getLlamacppDiagnostics = async () => ({})
export const cancelDiagnostics = async () => undefined
export const startDiagnostics = async () => undefined
export const onDiagnosticsEvent = () => () => undefined
export const getDiagnosticsReport = async () => ({})
export const isEngineWorkInFlight = async () => false
export const getLocalPropsExtension = () => undefined
export const readCtxLen = () => undefined
export const getLoadedModels = async () => []
export const unloadLlamaModel = async () => undefined
export const getEngineStatus = async () => ({})
