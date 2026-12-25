import { dialog } from 'electron';
import * as fs from 'fs';
import type FileData from '../../shared/fileData';

export default class FileHandler {
    static async openFileMenu(): Promise<FileData | null> {
        const result = await dialog.showOpenDialog({
            properties: ['openFile']
        }).catch((err) => console.error(err));

        if (!result || result.canceled) return null;

        const [filePath] = result.filePaths;
        const rawContent = fs.readFileSync(filePath, 'utf-8');
        const lineEnding = rawContent.match(/\r\n|\r|\n/)?.[0] ?? '\n';
        const content = rawContent.replace(/\r\n?/g, '\n');
        return { path: filePath, content: content, lineEnding: lineEnding };
    }

    static async createFileDialog(fileData: FileData): Promise<FileData | null> {
        const result = await dialog
            .showSaveDialog({})
            .catch((err) => console.error(err));

        if (!result || result.canceled) return null;

        return FileHandler.writeFile(result.filePath, fileData);
    }

    private static async writeFile(path: string, 
                                   fileData: FileData): Promise<FileData | null> {
        const { content, lineEnding } = fileData;
        try {
            await fs.promises.writeFile(path, content.replace(/\n/g, lineEnding));
        } catch (err) {
            dialog.showErrorBox('Failed to save file', String(err));
            return null;
        }
        return { path: path, content: content, lineEnding: lineEnding };
    }

    static async verifyFile(fileData: FileData): Promise<boolean> {
        const { path } = fileData;
        if (!path) return false;
        return fs.existsSync(path);
    }

    static async saveFile(fileData: FileData): Promise<FileData | null> {
        const { path } = fileData;
        if (!path) return FileHandler.createFileDialog(fileData);
        //TODO: Add error catch if file location differs from one saved
        return FileHandler.writeFile(path, fileData);
    }
}
