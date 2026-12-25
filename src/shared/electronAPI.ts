import type FileData from './fileData';

export default interface ElectronAPI {
    createNewFile: () => Promise<FileData | null>;
    newWindow: () => Promise<void>;
    openFile: () => Promise<FileData | null>;
    saveFile: (fileData: FileData) => Promise<FileData | null>;
    saveFileAs: (fileData: FileData) => Promise<FileData | null>;
    exitWindow: () => Promise<void>;
}
