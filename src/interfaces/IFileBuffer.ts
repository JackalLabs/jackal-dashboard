import type IFileMeta from "./IFileMeta";

export default interface FileBuffer {
    content: ArrayBuffer,
    meta: IFileMeta
}
